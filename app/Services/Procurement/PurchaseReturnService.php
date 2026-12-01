<?php

namespace App\Services\Procurement;

use App\Enums\ActivityLogCategory;
use App\Enums\PurchaseReturnReason;
use App\Enums\PurchaseReturnSettlementType;
use App\Enums\PurchaseReturnStatus;
use App\Enums\StockMovementType;
use App\Models\Catalog\Product;
use App\Models\Finance\AccountPayable;
use App\Models\Finance\FinancialAccount;
use App\Models\Inventory\StockMovement;
use App\Models\Procurement\PurchaseOrder;
use App\Models\Procurement\PurchaseOrderReceipt;
use App\Models\Procurement\PurchaseOrderReceiptItem;
use App\Models\Procurement\PurchaseReturn;
use App\Models\Procurement\PurchaseReturnItem;
use App\Models\Procurement\Supplier;
use App\Models\Users\User;
use App\Services\Finance\FinanceService;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class PurchaseReturnService
{
    public function __construct(public FinanceService $financeService) {}

    /**
     * Membuat Nota Retur Barang (NRB) dari penerimaan barang (LPB) tertentu.
     * Admin/Supervisor dapat langsung menyelesaikan (`finalizeImmediately = true`);
     * Staff Gudang membuat draft yang menunggu persetujuan.
     *
     * @param  array{
     *     purchase_order_receipt_id: int,
     *     settlement_type: string,
     *     financial_account_id?: int|null,
     *     reason: string,
     *     notes?: string|null,
     *     items: array<int, array{purchase_order_receipt_item_id: int, qty: int, item_notes?: string|null}>
     * }  $data
     */
    public function create(array $data, User $actor, bool $finalizeImmediately = false): PurchaseReturn
    {
        return DB::transaction(function () use ($data, $actor, $finalizeImmediately): PurchaseReturn {
            /** @var PurchaseOrderReceipt $receipt */
            $receipt = PurchaseOrderReceipt::query()
                ->where('id', (int) $data['purchase_order_receipt_id'])
                ->with([
                    'purchaseOrder.supplier',
                    'purchaseOrder.accountPayable',
                    'items.product',
                    'items.purchaseOrderItem',
                ])
                ->lockForUpdate()
                ->firstOrFail();

            /** @var PurchaseOrder $po */
            $po = $receipt->purchaseOrder;
            $settlementType = PurchaseReturnSettlementType::from((string) $data['settlement_type']);
            $reason = PurchaseReturnReason::from((string) $data['reason']);
            $financialAccountId = $settlementType === PurchaseReturnSettlementType::CashRefund
                && ! empty($data['financial_account_id'])
                ? (int) $data['financial_account_id']
                : null;

            if ($settlementType === PurchaseReturnSettlementType::CashRefund && $financialAccountId === null) {
                throw ValidationException::withMessages([
                    'financial_account_id' => 'Akun keuangan tujuan wajib dipilih untuk metode Pengembalian Dana.',
                ]);
            }

            if ($financialAccountId !== null) {
                $accountActive = FinancialAccount::query()
                    ->where('id', $financialAccountId)
                    ->where('is_active', true)
                    ->exists();
                if (! $accountActive) {
                    throw ValidationException::withMessages([
                        'financial_account_id' => 'Akun keuangan tujuan tidak ditemukan atau sedang nonaktif.',
                    ]);
                }
            }

            $receiptItemsMap = $receipt->items->keyBy('id');
            $alreadyReturnedMap = $this->getAlreadyReturnedQtyMap($receipt->items->pluck('id')->all());

            $requestedQtyByReceiptItem = [];
            $resolvedItems = [];
            $totalReturnAmount = 0.0;

            foreach ($data['items'] as $index => $row) {
                $receiptItemId = (int) $row['purchase_order_receipt_item_id'];
                /** @var PurchaseOrderReceiptItem|null $receiptItem */
                $receiptItem = $receiptItemsMap->get($receiptItemId);

                if (! $receiptItem instanceof PurchaseOrderReceiptItem) {
                    throw ValidationException::withMessages([
                        "items.{$index}.purchase_order_receipt_item_id" => 'Item penerimaan tidak ditemukan pada LPB yang dipilih.',
                    ]);
                }

                $qty = (int) $row['qty'];
                if ($qty < 1) {
                    throw ValidationException::withMessages([
                        "items.{$index}.qty" => 'Jumlah retur minimal 1.',
                    ]);
                }

                $baseUnit = $receiptItem->product?->base_unit ?: 'pcs';
                $conversionFactor = max(1, (int) $receiptItem->conversion_factor);
                $receivedBaseQty = (int) $receiptItem->base_qty_received > 0
                    ? (int) $receiptItem->base_qty_received
                    : (int) $receiptItem->qty_received * $conversionFactor;

                $alreadyReturnedBaseQty = $alreadyReturnedMap[$receiptItemId] ?? 0;
                $maxReturnable = max(0, $receivedBaseQty - $alreadyReturnedBaseQty);
                $cumulativeRequested = ($requestedQtyByReceiptItem[$receiptItemId] ?? 0) + $qty;

                if ($cumulativeRequested > $maxReturnable) {
                    throw ValidationException::withMessages([
                        "items.{$index}.qty" => sprintf(
                            'Jumlah retur untuk %s (%d %s) melebihi sisa qty diterima pada LPB (sisa dapat diretur: %d %s).',
                            $receiptItem->product?->name ?? "Produk #{$receiptItem->product_id}",
                            $cumulativeRequested,
                            $baseUnit,
                            $maxReturnable,
                            $baseUnit
                        ),
                    ]);
                }

                $requestedQtyByReceiptItem[$receiptItemId] = $cumulativeRequested;

                $baseQty = $qty;
                $baseUnitCost = (float) $receiptItem->base_unit_cost > 0
                    ? round((float) $receiptItem->base_unit_cost, 2)
                    : round((float) $receiptItem->unit_cost / $conversionFactor, 2);
                $subtotal = round($baseQty * $baseUnitCost, 2);
                $totalReturnAmount = round($totalReturnAmount + $subtotal, 2);

                $resolvedItems[] = [
                    'receipt_item' => $receiptItem,
                    'product_id' => $receiptItem->product_id,
                    'product_unit_id' => null,
                    'unit_name_snapshot' => $baseUnit,
                    'conversion_factor' => 1,
                    'qty' => $baseQty,
                    'base_qty' => $baseQty,
                    'unit_cost_snapshot' => $baseUnitCost,
                    'subtotal' => $subtotal,
                    'item_notes' => isset($row['item_notes']) && trim((string) $row['item_notes']) !== ''
                        ? trim((string) $row['item_notes'])
                        : null,
                ];
            }

            if (empty($resolvedItems)) {
                throw ValidationException::withMessages([
                    'items' => 'Minimal satu barang harus dipilih untuk diretur.',
                ]);
            }

            // Validasi awal sisa hutang jika mode reduce_payable
            if ($settlementType === PurchaseReturnSettlementType::ReducePayable) {
                /** @var AccountPayable|null $payable */
                $payable = AccountPayable::query()
                    ->where('purchase_order_id', $po->id)
                    ->first();

                if (! $payable instanceof AccountPayable || round((float) $payable->remaining_amount, 2) < $totalReturnAmount) {
                    $remaining = $payable instanceof AccountPayable ? round((float) $payable->remaining_amount, 2) : 0.0;
                    throw ValidationException::withMessages([
                        'settlement_type' => sprintf(
                            'Nilai retur (Rp %s) melebihi sisa hutang PO (Rp %s). Pilih metode Pengembalian Dana atau Kredit Supplier.',
                            number_format($totalReturnAmount, 0, ',', '.'),
                            number_format($remaining, 0, ',', '.')
                        ),
                    ]);
                }
            }

            $returnNumber = $this->generateReturnNumber();

            $purchaseReturn = PurchaseReturn::create([
                'return_number' => $returnNumber,
                'purchase_order_id' => $po->id,
                'purchase_order_receipt_id' => $receipt->id,
                'supplier_id' => $po->supplier_id,
                'status' => PurchaseReturnStatus::Draft,
                'settlement_type' => $settlementType,
                'financial_account_id' => $financialAccountId,
                'total_return_amount' => $totalReturnAmount,
                'payable_deducted_amount' => 0,
                'refunded_amount' => 0,
                'credit_issued_amount' => 0,
                'reason' => $reason,
                'notes' => isset($data['notes']) && trim((string) $data['notes']) !== ''
                    ? trim((string) $data['notes'])
                    : null,
                'created_by' => $actor->id,
            ]);

            foreach ($resolvedItems as $item) {
                PurchaseReturnItem::create([
                    'purchase_return_id' => $purchaseReturn->id,
                    'purchase_order_receipt_item_id' => $item['receipt_item']->id,
                    'product_id' => $item['product_id'],
                    'product_unit_id' => $item['product_unit_id'],
                    'unit_name_snapshot' => $item['unit_name_snapshot'],
                    'conversion_factor' => $item['conversion_factor'],
                    'qty' => $item['qty'],
                    'base_qty' => $item['base_qty'],
                    'unit_cost_snapshot' => $item['unit_cost_snapshot'],
                    'subtotal' => $item['subtotal'],
                    'item_notes' => $item['item_notes'],
                ]);
            }

            if ($finalizeImmediately) {
                return $this->finalizeInternal($purchaseReturn, $actor);
            }

            activity(ActivityLogCategory::PurchaseOrder->value)
                ->event('created')
                ->performedOn($purchaseReturn)
                ->causedBy($actor)
                ->withProperties([
                    'return_number' => $purchaseReturn->return_number,
                    'po_number' => $po->po_number,
                    'receipt_number' => $receipt->receipt_number,
                    'settlement_type' => $settlementType->value,
                    'reason' => $reason->value,
                    'total_return_amount' => $totalReturnAmount,
                    'status' => PurchaseReturnStatus::Draft->value,
                ])
                ->log(sprintf(
                    'Draft Nota Retur Barang %s untuk PO %s sebesar Rp %s dibuat oleh %s.',
                    $purchaseReturn->return_number,
                    $po->po_number,
                    number_format($totalReturnAmount, 0, ',', '.'),
                    $actor->name
                ));

            return $purchaseReturn->load([
                'purchaseOrder',
                'receipt',
                'supplier',
                'financialAccount',
                'creator',
                'approver',
                'items.product',
            ]);
        });
    }

    /**
     * Menyetujui & menyelesaikan Draft NRB secara atomik (potong stok + sesuaikan hutang/refund/kredit).
     */
    public function finalize(PurchaseReturn $purchaseReturn, User $actor): PurchaseReturn
    {
        return DB::transaction(fn (): PurchaseReturn => $this->finalizeInternal($purchaseReturn, $actor));
    }

    /**
     * Membatalkan NRB yang masih berstatus Draft.
     */
    public function cancel(PurchaseReturn $purchaseReturn, User $actor, ?string $reason = null): PurchaseReturn
    {
        return DB::transaction(function () use ($purchaseReturn, $actor, $reason): PurchaseReturn {
            /** @var PurchaseReturn $locked */
            $locked = PurchaseReturn::query()
                ->where('id', $purchaseReturn->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->status !== PurchaseReturnStatus::Draft) {
                throw ValidationException::withMessages([
                    'status' => "NRB {$locked->return_number} berstatus {$locked->status->label()} sehingga tidak dapat dibatalkan.",
                ]);
            }

            $locked->status = PurchaseReturnStatus::Cancelled;
            if ($reason !== null && trim($reason) !== '') {
                $locked->notes = trim(($locked->notes ? $locked->notes."\n" : '').'Alasan pembatalan: '.trim($reason));
            }
            $locked->save();

            activity(ActivityLogCategory::PurchaseOrder->value)
                ->event('cancelled')
                ->performedOn($locked)
                ->causedBy($actor)
                ->withProperties([
                    'return_number' => $locked->return_number,
                    'old_status' => PurchaseReturnStatus::Draft->value,
                    'new_status' => PurchaseReturnStatus::Cancelled->value,
                    'reason' => $reason,
                ])
                ->log("Nota Retur Barang {$locked->return_number} dibatalkan oleh {$actor->name}.");

            return $locked->refresh()->load([
                'purchaseOrder',
                'receipt',
                'supplier',
                'financialAccount',
                'creator',
                'approver',
                'items.product',
            ]);
        });
    }

    /**
     * Hitung 4 metrik KPI utama NRB (kompatibel PostgreSQL & SQLite).
     *
     * @return array{
     *     total_returns: int,
     *     draft_returns: int,
     *     total_return_amount: float,
     *     total_payable_deducted: float,
     *     total_refunded_amount: float,
     *     total_credit_issued: float
     * }
     */
    public function getSummary(): array
    {
        $completed = PurchaseReturnStatus::Completed->value;
        $draft = PurchaseReturnStatus::Draft->value;

        $row = PurchaseReturn::query()
            ->selectRaw(
                'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as total_returns,
                SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as draft_returns,
                COALESCE(SUM(CASE WHEN status = ? THEN total_return_amount ELSE 0 END), 0) as total_return_amount,
                COALESCE(SUM(CASE WHEN status = ? THEN payable_deducted_amount ELSE 0 END), 0) as total_payable_deducted,
                COALESCE(SUM(CASE WHEN status = ? THEN refunded_amount ELSE 0 END), 0) as total_refunded_amount,
                COALESCE(SUM(CASE WHEN status = ? THEN credit_issued_amount ELSE 0 END), 0) as total_credit_issued',
                [$completed, $draft, $completed, $completed, $completed, $completed]
            )
            ->first();

        return [
            'total_returns' => (int) ($row->total_returns ?? 0),
            'draft_returns' => (int) ($row->draft_returns ?? 0),
            'total_return_amount' => round((float) ($row->total_return_amount ?? 0), 2),
            'total_payable_deducted' => round((float) ($row->total_payable_deducted ?? 0), 2),
            'total_refunded_amount' => round((float) ($row->total_refunded_amount ?? 0), 2),
            'total_credit_issued' => round((float) ($row->total_credit_issued ?? 0), 2),
        ];
    }

    /**
     * Akumulasi qty yang sudah diretur per purchase_order_receipt_item_id pada seluruh NRB non-cancelled.
     *
     * @param  array<int, int>  $receiptItemIds
     * @return array<int, int>
     */
    public function getAlreadyReturnedQtyMap(array $receiptItemIds, ?int $excludeReturnId = null): array
    {
        if (empty($receiptItemIds)) {
            return [];
        }

        return PurchaseReturnItem::query()
            ->whereIn('purchase_order_receipt_item_id', $receiptItemIds)
            ->whereHas('purchaseReturn', function ($q) use ($excludeReturnId): void {
                $q->where('status', '!=', PurchaseReturnStatus::Cancelled->value);
                if ($excludeReturnId !== null) {
                    $q->where('id', '!=', $excludeReturnId);
                }
            })
            ->selectRaw('purchase_order_receipt_item_id, COALESCE(SUM(base_qty), 0) as total_returned')
            ->groupBy('purchase_order_receipt_item_id')
            ->pluck('total_returned', 'purchase_order_receipt_item_id')
            ->map(fn ($v): int => (int) $v)
            ->all();
    }

    private function finalizeInternal(PurchaseReturn $purchaseReturn, User $actor): PurchaseReturn
    {
        /** @var PurchaseReturn $locked */
        $locked = PurchaseReturn::query()
            ->where('id', $purchaseReturn->id)
            ->lockForUpdate()
            ->firstOrFail();

        if ($locked->status !== PurchaseReturnStatus::Draft) {
            throw ValidationException::withMessages([
                'status' => "NRB {$locked->return_number} berstatus {$locked->status->label()} sehingga tidak dapat diselesaikan lagi.",
            ]);
        }

        $locked->load(['purchaseOrder', 'receipt', 'supplier', 'items.receiptItem', 'items.product']);

        // 1. Validasi ulang akumulasi qty terhadap LPB (cegah race condition antar draft)
        $receiptItemIds = $locked->items->pluck('purchase_order_receipt_item_id')->unique()->values()->all();
        $otherReturnedMap = $this->getAlreadyReturnedQtyMap($receiptItemIds, $locked->id);

        foreach ($locked->items as $item) {
            $receiptItem = $item->receiptItem;
            $conv = max(1, (int) ($receiptItem?->conversion_factor ?? 1));
            $receivedBaseQty = $receiptItem && (int) $receiptItem->base_qty_received > 0
                ? (int) $receiptItem->base_qty_received
                : (int) ($receiptItem?->qty_received ?? 0) * $conv;
            $otherReturned = $otherReturnedMap[$item->purchase_order_receipt_item_id] ?? 0;
            $maxAllowed = max(0, $receivedBaseQty - $otherReturned);

            if ((int) $item->base_qty > $maxAllowed) {
                throw ValidationException::withMessages([
                    'items' => sprintf(
                        'Qty retur %s (%d %s) melebihi sisa qty LPB yang tersedia (%d %s).',
                        $item->product?->name ?? "Produk #{$item->product_id}",
                        (int) $item->base_qty,
                        $item->unit_name_snapshot,
                        $maxAllowed,
                        $item->unit_name_snapshot
                    ),
                ]);
            }
        }

        // 2. Kunci baris produk secara terurut untuk mencegah deadlock & validasi stok tersedia >= base_qty
        $productIds = $locked->items->pluck('product_id')->unique()->sort()->values()->all();
        /** @var EloquentCollection<int, Product> $lockedProducts */
        $lockedProducts = Product::query()
            ->whereIn('id', $productIds)
            ->orderBy('id')
            ->lockForUpdate()
            ->get()
            ->keyBy('id');

        $neededBaseQtyByProduct = [];
        foreach ($locked->items as $item) {
            $neededBaseQtyByProduct[$item->product_id] = ($neededBaseQtyByProduct[$item->product_id] ?? 0) + (int) $item->base_qty;
        }

        foreach ($neededBaseQtyByProduct as $pid => $totalNeeded) {
            /** @var Product $product */
            $product = $lockedProducts->get($pid);
            if ((int) $product->stock < $totalNeeded) {
                throw ValidationException::withMessages([
                    'items' => sprintf(
                        'Stok %s tidak mencukupi untuk diretur ke supplier (stok tersedia: %d %s, dibutuhkan: %d %s).',
                        $product->name,
                        (int) $product->stock,
                        $product->base_unit ?: 'pcs',
                        $totalNeeded,
                        $product->base_unit ?: 'pcs'
                    ),
                ]);
            }
        }

        // 3. Kurangi stok produk & catat StockMovement (StockMovementType::PurchaseReturn)
        $logItems = [];
        foreach ($locked->items as $item) {
            /** @var Product $product */
            $product = $lockedProducts->get($item->product_id);
            $stockBefore = (int) $product->stock;
            $stockAfter = $stockBefore - (int) $item->base_qty;

            $product->stock = $stockAfter;
            $product->save();

            StockMovement::create([
                'product_id' => $product->id,
                'type' => StockMovementType::PurchaseReturn,
                'reference_type' => PurchaseReturn::class,
                'reference_id' => $locked->id,
                'stock_before' => $stockBefore,
                'qty_change' => -(int) $item->base_qty,
                'stock_after' => $stockAfter,
                'unit_cost' => round((float) $item->unit_cost_snapshot / max(1, (int) $item->conversion_factor), 2),
                'notes' => sprintf(
                    'Retur Pembelian %s (%s): %d %s (%d %s) - %s',
                    $locked->return_number,
                    $locked->purchaseOrder?->po_number ?? '-',
                    (int) $item->qty,
                    $item->unit_name_snapshot,
                    (int) $item->base_qty,
                    $product->base_unit ?: 'pcs',
                    $locked->reason->label()
                ),
                'created_by' => $actor->id,
            ]);

            $logItems[] = [
                'product_name' => $product->name,
                'unit_name' => $item->unit_name_snapshot,
                'qty' => (int) $item->qty,
                'base_qty' => (int) $item->base_qty,
                'unit_cost' => (float) $item->unit_cost_snapshot,
                'subtotal' => (float) $item->subtotal,
                'old_stock' => $stockBefore,
                'new_stock' => $stockAfter,
            ];
        }

        // 4. Eksekusi penyesuaian finansial sesuai settlement_type
        $totalAmount = round((float) $locked->total_return_amount, 2);
        $payableDeducted = 0.0;
        $refundedAmount = 0.0;
        $creditIssued = 0.0;

        if ($locked->settlement_type === PurchaseReturnSettlementType::ReducePayable) {
            $this->financeService->deductPayableForPurchaseReturn($locked, $actor);
            $payableDeducted = $totalAmount;
        } elseif ($locked->settlement_type === PurchaseReturnSettlementType::CashRefund) {
            $this->financeService->recordPurchaseReturnRefund($locked, $actor);
            $refundedAmount = $totalAmount;
        } elseif ($locked->settlement_type === PurchaseReturnSettlementType::SupplierCredit) {
            /** @var Supplier $lockedSupplier */
            $lockedSupplier = Supplier::withTrashed()
                ->where('id', $locked->supplier_id)
                ->lockForUpdate()
                ->firstOrFail();

            $oldCredit = round((float) $lockedSupplier->credit_balance, 2);
            $newCredit = round($oldCredit + $totalAmount, 2);
            $lockedSupplier->credit_balance = $newCredit;
            $lockedSupplier->save();
            $creditIssued = $totalAmount;

            activity(ActivityLogCategory::Supplier->value)
                ->event('updated')
                ->performedOn($lockedSupplier)
                ->causedBy($actor)
                ->withProperties([
                    'return_number' => $locked->return_number,
                    'po_number' => $locked->purchaseOrder?->po_number,
                    'old_credit_balance' => $oldCredit,
                    'new_credit_balance' => $newCredit,
                    'credit_issued_amount' => $creditIssued,
                ])
                ->log(sprintf(
                    'Saldo kredit supplier %s bertambah Rp %s dari NRB %s.',
                    $lockedSupplier->name,
                    number_format($creditIssued, 0, ',', '.'),
                    $locked->return_number
                ));
        }

        // 5. Finalisasi status NRB
        $locked->update([
            'status' => PurchaseReturnStatus::Completed,
            'payable_deducted_amount' => $payableDeducted,
            'refunded_amount' => $refundedAmount,
            'credit_issued_amount' => $creditIssued,
            'approved_by' => $actor->id,
            'completed_at' => now(),
        ]);

        // 6. Catat Spatie Activity Log pada NRB & PO terkait
        activity(ActivityLogCategory::PurchaseOrder->value)
            ->event('completed')
            ->performedOn($locked)
            ->causedBy($actor)
            ->withProperties([
                'return_number' => $locked->return_number,
                'po_number' => $locked->purchaseOrder?->po_number,
                'receipt_number' => $locked->receipt?->receipt_number,
                'settlement_type' => $locked->settlement_type->value,
                'reason' => $locked->reason->value,
                'total_return_amount' => $totalAmount,
                'payable_deducted_amount' => $payableDeducted,
                'refunded_amount' => $refundedAmount,
                'credit_issued_amount' => $creditIssued,
                'approved_by' => $actor->name,
                'returned_items' => $logItems,
            ])
            ->log(sprintf(
                'Nota Retur Barang %s untuk PO %s sebesar Rp %s diselesaikan (%s) oleh %s.',
                $locked->return_number,
                $locked->purchaseOrder?->po_number ?? '-',
                number_format($totalAmount, 0, ',', '.'),
                $locked->settlement_type->shortLabel(),
                $actor->name
            ));

        if ($locked->purchaseOrder instanceof PurchaseOrder) {
            activity(ActivityLogCategory::PurchaseOrder->value)
                ->event('updated')
                ->performedOn($locked->purchaseOrder)
                ->causedBy($actor)
                ->withProperties([
                    'event' => 'purchase_returned',
                    'return_number' => $locked->return_number,
                    'po_number' => $locked->purchaseOrder->po_number,
                    'settlement_type' => $locked->settlement_type->label(),
                    'total_return_amount' => $totalAmount,
                    'payable_deducted_amount' => $payableDeducted,
                    'refunded_amount' => $refundedAmount,
                    'credit_issued_amount' => $creditIssued,
                ])
                ->log(sprintf(
                    'Retur pembelian %s sebesar Rp %s diproses untuk PO %s (%s).',
                    $locked->return_number,
                    number_format($totalAmount, 0, ',', '.'),
                    $locked->purchaseOrder->po_number,
                    $locked->settlement_type->shortLabel()
                ));
        }

        return $locked->refresh()->load([
            'purchaseOrder.accountPayable',
            'receipt',
            'supplier',
            'financialAccount',
            'creator',
            'approver',
            'items.product',
        ]);
    }

    private function generateReturnNumber(): string
    {
        $dateStr = now()->format('Ymd');
        $prefix = "NRB-{$dateStr}-";

        $latest = PurchaseReturn::query()
            ->where('return_number', 'like', "{$prefix}%")
            ->orderByDesc('return_number')
            ->lockForUpdate()
            ->value('return_number');

        $nextNumber = $latest ? ((int) substr((string) $latest, strlen($prefix)) + 1) : 1;

        return sprintf('%s%04d', $prefix, $nextNumber);
    }
}
