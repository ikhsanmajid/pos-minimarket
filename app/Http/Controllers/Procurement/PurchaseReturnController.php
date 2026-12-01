<?php

namespace App\Http\Controllers\Procurement;

use App\Enums\PurchaseReturnReason;
use App\Enums\PurchaseReturnSettlementType;
use App\Enums\PurchaseReturnStatus;
use App\Enums\UserRoles;
use App\Http\Controllers\Controller;
use App\Http\Requests\Procurement\StorePurchaseReturnRequest;
use App\Models\Finance\FinancialAccount;
use App\Models\Procurement\PurchaseOrderReceipt;
use App\Models\Procurement\PurchaseOrderReceiptItem;
use App\Models\Procurement\PurchaseReturn;
use App\Models\Procurement\Supplier;
use App\Models\Users\User;
use App\Services\Procurement\PurchaseReturnService;
use App\Services\Settings\StoreSettingService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;

class PurchaseReturnController extends Controller
{
    public function __construct(
        public PurchaseReturnService $purchaseReturnService,
        public StoreSettingService $storeSettingService,
    ) {}

    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', PurchaseReturn::class);

        $filters = $request->only([
            'search',
            'supplier_id',
            'status',
            'reason',
            'settlement_type',
            'date_from',
            'date_to',
            'sort',
            'direction',
            'table_sort',
            'table_direction',
        ]);

        $perPage = $request->integer('per_page', 10);
        $allowedSorts = ['return_number', 'total_return_amount', 'status', 'reason', 'settlement_type', 'created_at', 'completed_at'];

        $tableSort = $request->input('table_sort');
        $tableDirection = strtolower((string) $request->input('table_direction')) === 'desc' ? 'desc' : 'asc';
        $hasTableSort = ! empty($tableSort) && in_array($tableSort, $allowedSorts, true);

        $toolbarSort = $request->input('sort');
        $toolbarDirection = strtolower((string) $request->input('direction')) === 'asc' ? 'asc' : 'desc';
        $hasToolbarSort = ! empty($toolbarSort) && in_array($toolbarSort, $allowedSorts, true);

        $likeOperator = DB::getDriverName() === 'pgsql' ? 'ilike' : 'like';

        $query = PurchaseReturn::query()
            ->with([
                'purchaseOrder:id,po_number',
                'receipt:id,receipt_number',
                'supplier:id,code,name',
                'creator:id,name',
                'approver:id,name',
            ])
            ->withCount('items')
            ->when($request->filled('search'), function ($q) use ($request, $likeOperator): void {
                $term = trim((string) $request->input('search'));
                $q->where(function ($sub) use ($term, $likeOperator): void {
                    $sub->where('return_number', $likeOperator, "%{$term}%")
                        ->orWhereHas('purchaseOrder', fn ($poq) => $poq->where('po_number', $likeOperator, "%{$term}%"))
                        ->orWhereHas('receipt', fn ($rq) => $rq->where('receipt_number', $likeOperator, "%{$term}%"))
                        ->orWhereHas('supplier', fn ($sq) => $sq->where('name', $likeOperator, "%{$term}%"));
                });
            })
            ->when($request->filled('supplier_id') && $request->input('supplier_id') !== 'all', function ($q) use ($request): void {
                $q->where('supplier_id', (int) $request->input('supplier_id'));
            })
            ->when($request->filled('status') && $request->input('status') !== 'all', function ($q) use ($request): void {
                $q->where('status', (string) $request->input('status'));
            })
            ->when($request->filled('reason') && $request->input('reason') !== 'all', function ($q) use ($request): void {
                $q->where('reason', (string) $request->input('reason'));
            })
            ->when($request->filled('settlement_type') && $request->input('settlement_type') !== 'all', function ($q) use ($request): void {
                $q->where('settlement_type', (string) $request->input('settlement_type'));
            })
            ->when($request->filled('date_from'), function ($q) use ($request): void {
                $q->whereDate('created_at', '>=', (string) $request->input('date_from'));
            })
            ->when($request->filled('date_to'), function ($q) use ($request): void {
                $q->whereDate('created_at', '<=', (string) $request->input('date_to'));
            });

        if ($hasTableSort) {
            $query->orderBy($tableSort, $tableDirection);
        }
        if ($hasToolbarSort && (! $hasTableSort || $toolbarSort !== $tableSort)) {
            $query->orderBy($toolbarSort, $toolbarDirection);
        }
        if (! $hasTableSort && ! $hasToolbarSort) {
            $query->latest('id');
        } else {
            $query->orderByDesc('id');
        }

        $purchaseReturns = $query->paginate($perPage)
            ->withQueryString()
            ->through(fn (PurchaseReturn $ret): array => [
                'id' => $ret->id,
                'return_number' => $ret->return_number,
                'purchase_order_id' => $ret->purchase_order_id,
                'po_number' => $ret->purchaseOrder?->po_number ?? '-',
                'receipt_number' => $ret->receipt?->receipt_number ?? '-',
                'supplier_id' => $ret->supplier_id,
                'supplier_name' => $ret->supplier?->name ?? '-',
                'status' => $ret->status->value,
                'status_label' => $ret->status->label(),
                'settlement_type' => $ret->settlement_type->value,
                'settlement_type_label' => $ret->settlement_type->shortLabel(),
                'reason' => $ret->reason->value,
                'reason_label' => $ret->reason->label(),
                'items_count' => (int) ($ret->items_count ?? 0),
                'total_return_amount' => (float) $ret->total_return_amount,
                'payable_deducted_amount' => (float) $ret->payable_deducted_amount,
                'refunded_amount' => (float) $ret->refunded_amount,
                'credit_issued_amount' => (float) $ret->credit_issued_amount,
                'creator_name' => $ret->creator?->name ?? 'Sistem',
                'approver_name' => $ret->approver?->name,
                'created_at' => $ret->created_at?->format('d M Y H:i') ?? '-',
                'completed_at' => $ret->completed_at?->format('d M Y H:i'),
            ]);

        $suppliers = Supplier::query()
            ->orderBy('name')
            ->get(['id', 'code', 'name'])
            ->map(fn (Supplier $s): array => [
                'id' => $s->id,
                'code' => $s->code,
                'name' => $s->name,
            ])
            ->values()
            ->all();

        /** @var User $user */
        $user = $request->user();

        return Inertia::render('POS/PurchaseReturns/PurchaseReturn', [
            'purchaseReturns' => $purchaseReturns,
            'filters' => $filters,
            'summary' => $this->purchaseReturnService->getSummary(),
            'suppliers' => $suppliers,
            'statusOptions' => PurchaseReturnStatus::options(),
            'reasonOptions' => PurchaseReturnReason::options(),
            'settlementOptions' => PurchaseReturnSettlementType::options(),
            'canCreate' => $user->can('create', PurchaseReturn::class),
        ]);
    }

    public function searchReceipts(Request $request): JsonResponse
    {
        Gate::authorize('create', PurchaseReturn::class);

        $search = trim((string) $request->input('search', ''));
        $purchaseOrderId = $request->integer('purchase_order_id') ?: null;
        $likeOperator = DB::getDriverName() === 'pgsql' ? 'ilike' : 'like';

        $receiptsQuery = PurchaseOrderReceipt::query()
            ->with([
                'purchaseOrder:id,po_number,supplier_id,payment_status,total_amount',
                'purchaseOrder.supplier:id,code,name,credit_balance',
                'purchaseOrder.accountPayable:id,purchase_order_id,payable_number,total_amount,paid_amount,remaining_amount,status',
                'items.product:id,name,barcode,base_unit,stock',
            ])
            ->when($purchaseOrderId !== null, fn ($q) => $q->where('purchase_order_id', $purchaseOrderId))
            ->when($search !== '', function ($q) use ($search, $likeOperator): void {
                $q->where(function ($sub) use ($search, $likeOperator): void {
                    $sub->where('receipt_number', $likeOperator, "%{$search}%")
                        ->orWhere('supplier_delivery_note', $likeOperator, "%{$search}%")
                        ->orWhereHas('purchaseOrder', fn ($poq) => $poq->where('po_number', $likeOperator, "%{$search}%"))
                        ->orWhereHas('purchaseOrder.supplier', fn ($sq) => $sq->where('name', $likeOperator, "%{$search}%"));
                });
            })
            ->latest('id')
            ->limit(20);

        $receiptModels = $receiptsQuery->get();

        return response()->json($this->formatReceiptOptions($receiptModels));
    }

    public function create(Request $request): Response
    {
        Gate::authorize('create', PurchaseReturn::class);

        $preselectedPoId = $request->integer('purchase_order_id') ?: null;
        $preselectedReceiptId = $request->integer('receipt_id') ?: null;

        $receiptsQuery = PurchaseOrderReceipt::query()
            ->with([
                'purchaseOrder:id,po_number,supplier_id,payment_status,total_amount',
                'purchaseOrder.supplier:id,code,name,credit_balance',
                'purchaseOrder.accountPayable:id,purchase_order_id,payable_number,total_amount,paid_amount,remaining_amount,status',
                'items.product:id,name,barcode,base_unit,stock',
            ])
            ->latest('id')
            ->limit(20);

        if ($preselectedReceiptId !== null) {
            $receiptsQuery->where('id', $preselectedReceiptId);
        } elseif ($preselectedPoId !== null) {
            $receiptsQuery->where('purchase_order_id', $preselectedPoId);
        }

        $receiptModels = $receiptsQuery->get();
        $receipts = $this->formatReceiptOptions($receiptModels);

        $financialAccounts = FinancialAccount::query()
            ->where('is_active', true)
            ->orderByDesc('is_default')
            ->orderBy('name')
            ->get(['id', 'code', 'name', 'type', 'current_balance', 'is_default'])
            ->map(fn (FinancialAccount $acc): array => [
                'id' => $acc->id,
                'code' => $acc->code,
                'name' => $acc->name,
                'type' => $acc->type->value,
                'type_label' => $acc->type->label(),
                'current_balance' => (float) $acc->current_balance,
                'is_default' => (bool) $acc->is_default,
            ])
            ->values()
            ->all();

        /** @var User $user */
        $user = $request->user();

        return Inertia::render('POS/PurchaseReturns/CreatePurchaseReturn', [
            'receipts' => $receipts,
            'preselectedReceiptId' => $preselectedReceiptId,
            'preselectedPoId' => $preselectedPoId,
            'financialAccounts' => $financialAccounts,
            'reasonOptions' => PurchaseReturnReason::options(),
            'settlementOptions' => PurchaseReturnSettlementType::options(),
            'canFinalizeDirectly' => $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor]),
        ]);
    }

    public function store(StorePurchaseReturnRequest $request): RedirectResponse
    {
        /** @var User $actor */
        $actor = $request->user();
        $validated = $request->validated();

        $canFinalizeDirectly = $actor->hasRoles([UserRoles::Admin, UserRoles::Supervisor]);
        $saveAsDraft = (bool) ($validated['save_as_draft'] ?? false);
        $finalizeImmediately = $canFinalizeDirectly && ! $saveAsDraft;

        $purchaseReturn = $this->purchaseReturnService->create($validated, $actor, $finalizeImmediately);

        $message = $purchaseReturn->status === PurchaseReturnStatus::Completed
            ? "Nota Retur Barang {$purchaseReturn->return_number} berhasil diproses dan diselesaikan."
            : "Draft Nota Retur Barang {$purchaseReturn->return_number} berhasil dibuat dan menunggu persetujuan.";

        return redirect()->route('pos.purchase-returns.show', $purchaseReturn->id)
            ->with('success', $message);
    }

    public function show(Request $request, PurchaseReturn $purchaseReturn): Response
    {
        Gate::authorize('view', $purchaseReturn);

        $purchaseReturn->load([
            'purchaseOrder.accountPayable',
            'receipt',
            'supplier',
            'financialAccount',
            'creator',
            'approver',
            'items.product',
        ]);

        /** @var User $user */
        $user = $request->user();
        $payable = $purchaseReturn->purchaseOrder?->accountPayable;

        return Inertia::render('POS/PurchaseReturns/DetailPurchaseReturn', [
            'purchaseReturn' => [
                'id' => $purchaseReturn->id,
                'return_number' => $purchaseReturn->return_number,
                'status' => $purchaseReturn->status->value,
                'status_label' => $purchaseReturn->status->label(),
                'settlement_type' => $purchaseReturn->settlement_type->value,
                'settlement_type_label' => $purchaseReturn->settlement_type->label(),
                'settlement_type_short' => $purchaseReturn->settlement_type->shortLabel(),
                'reason' => $purchaseReturn->reason->value,
                'reason_label' => $purchaseReturn->reason->label(),
                'notes' => $purchaseReturn->notes,
                'total_return_amount' => (float) $purchaseReturn->total_return_amount,
                'payable_deducted_amount' => (float) $purchaseReturn->payable_deducted_amount,
                'refunded_amount' => (float) $purchaseReturn->refunded_amount,
                'credit_issued_amount' => (float) $purchaseReturn->credit_issued_amount,
                'created_at' => $purchaseReturn->created_at?->format('d M Y H:i') ?? '-',
                'completed_at' => $purchaseReturn->completed_at?->format('d M Y H:i'),
                'creator_name' => $purchaseReturn->creator?->name ?? 'Sistem',
                'approver_name' => $purchaseReturn->approver?->name,
                'purchase_order' => $purchaseReturn->purchaseOrder ? [
                    'id' => $purchaseReturn->purchaseOrder->id,
                    'po_number' => $purchaseReturn->purchaseOrder->po_number,
                    'payment_status' => $purchaseReturn->purchaseOrder->payment_status->value,
                    'payment_status_label' => $purchaseReturn->purchaseOrder->payment_status->label(),
                ] : null,
                'receipt' => $purchaseReturn->receipt ? [
                    'id' => $purchaseReturn->receipt->id,
                    'receipt_number' => $purchaseReturn->receipt->receipt_number,
                    'received_date' => $purchaseReturn->receipt->received_date?->format('d M Y') ?? '-',
                    'supplier_delivery_note' => $purchaseReturn->receipt->supplier_delivery_note,
                ] : null,
                'supplier' => $purchaseReturn->supplier ? [
                    'id' => $purchaseReturn->supplier->id,
                    'code' => $purchaseReturn->supplier->code,
                    'name' => $purchaseReturn->supplier->name,
                    'phone' => $purchaseReturn->supplier->phone,
                    'credit_balance' => (float) $purchaseReturn->supplier->credit_balance,
                ] : null,
                'financial_account' => $purchaseReturn->financialAccount ? [
                    'id' => $purchaseReturn->financialAccount->id,
                    'code' => $purchaseReturn->financialAccount->code,
                    'name' => $purchaseReturn->financialAccount->name,
                ] : null,
                'account_payable' => $payable ? [
                    'payable_number' => $payable->payable_number,
                    'total_amount' => (float) $payable->total_amount,
                    'paid_amount' => (float) $payable->paid_amount,
                    'remaining_amount' => (float) $payable->remaining_amount,
                    'status' => $payable->status->value,
                    'status_label' => $payable->status->label(),
                ] : null,
                'items' => $purchaseReturn->items->map(fn ($item): array => [
                    'id' => $item->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product?->name ?? "Produk #{$item->product_id}",
                    'barcode' => $item->product?->barcode ?? '-',
                    'base_unit' => $item->product?->base_unit ?: 'pcs',
                    'unit_name_snapshot' => $item->unit_name_snapshot,
                    'conversion_factor' => (int) $item->conversion_factor,
                    'qty' => (int) $item->qty,
                    'base_qty' => (int) $item->base_qty,
                    'unit_cost_snapshot' => (float) $item->unit_cost_snapshot,
                    'subtotal' => (float) $item->subtotal,
                    'item_notes' => $item->item_notes,
                ])->values()->all(),
            ],
            'permissions' => [
                'canApprove' => $user->can('approve', $purchaseReturn),
                'canCancel' => $user->can('cancel', $purchaseReturn),
                'canPrintPdf' => $user->can('printPdf', $purchaseReturn),
            ],
            'activities' => Inertia::optional(function () use ($request, $purchaseReturn): array {
                $perPage = $request->integer('per_page', 10);

                $paginated = Activity::forSubject($purchaseReturn)
                    ->with('causer')
                    ->latest('id')
                    ->paginate($perPage)
                    ->withQueryString();

                return [
                    'data' => collect($paginated->items())->map(fn (Activity $act): array => [
                        'id' => $act->id,
                        'description' => $act->description,
                        'event' => $act->event,
                        'causer_name' => $act->causer instanceof User ? $act->causer->name : 'Sistem',
                        'causer_role' => $act->causer instanceof User ? ($act->causer->role?->label() ?? $act->causer->role?->value) : null,
                        'attribute_changes' => $act->attribute_changes?->toArray() ?? [],
                        'properties' => $act->properties?->toArray() ?? [],
                        'created_at' => $act->created_at?->format('d M Y H:i:s'),
                        'created_at_human' => $act->created_at?->diffForHumans(),
                    ])->all(),
                    'current_page' => $paginated->currentPage(),
                    'last_page' => $paginated->lastPage(),
                    'per_page' => $paginated->perPage(),
                    'total' => $paginated->total(),
                    'from' => $paginated->firstItem(),
                    'to' => $paginated->lastItem(),
                ];
            }),
        ]);
    }

    public function approve(Request $request, PurchaseReturn $purchaseReturn): RedirectResponse
    {
        Gate::authorize('approve', $purchaseReturn);

        /** @var User $actor */
        $actor = $request->user();
        $completed = $this->purchaseReturnService->finalize($purchaseReturn, $actor);

        return back()->with('success', "Nota Retur Barang {$completed->return_number} berhasil disetujui dan diselesaikan.");
    }

    public function cancel(Request $request, PurchaseReturn $purchaseReturn): RedirectResponse
    {
        Gate::authorize('cancel', $purchaseReturn);

        /** @var User $actor */
        $actor = $request->user();
        $reason = $request->filled('reason') ? trim((string) $request->input('reason')) : null;
        $cancelled = $this->purchaseReturnService->cancel($purchaseReturn, $actor, $reason);

        return back()->with('success', "Nota Retur Barang {$cancelled->return_number} berhasil dibatalkan.");
    }

    public function printPdf(PurchaseReturn $purchaseReturn): HttpResponse|JsonResponse
    {
        Gate::authorize('printPdf', $purchaseReturn);

        $purchaseReturn->load([
            'purchaseOrder',
            'receipt',
            'supplier',
            'financialAccount',
            'creator',
            'approver',
            'items.product',
        ]);

        $storeSettings = $this->storeSettingService->get();

        $pdf = Pdf::loadView('pdf.purchase-return', [
            'purchaseReturn' => $purchaseReturn,
            'storeSettings' => $storeSettings,
        ])->setPaper('a4', 'portrait');

        return $pdf->stream("{$purchaseReturn->return_number}.pdf");
    }

    /**
     * Format koleksi PurchaseOrderReceipt menjadi payload option siap pakai untuk SelectReceiptAsync.
     *
     * @param  Collection<int, PurchaseOrderReceipt>  $receiptModels
     * @return array<int, array<string, mixed>>
     */
    private function formatReceiptOptions(Collection $receiptModels): array
    {
        $allReceiptItemIds = $receiptModels->flatMap(fn (PurchaseOrderReceipt $r) => $r->items->pluck('id'))->all();
        $alreadyReturnedMap = $this->purchaseReturnService->getAlreadyReturnedQtyMap($allReceiptItemIds);

        return $receiptModels->map(function (PurchaseOrderReceipt $receipt) use ($alreadyReturnedMap): array {
            $po = $receipt->purchaseOrder;
            $payable = $po?->accountPayable;
            $poNumber = $po?->po_number ?? '-';
            $supplierName = $po?->supplier?->name ?? '-';
            $receivedDate = $receipt->received_date?->format('d M Y') ?? '-';

            $items = $receipt->items->map(function (PurchaseOrderReceiptItem $item) use ($alreadyReturnedMap): array {
                $conversionFactor = max(1, (int) $item->conversion_factor);
                $baseQtyReceived = (int) $item->base_qty_received > 0
                    ? (int) $item->base_qty_received
                    : (int) $item->qty_received * $conversionFactor;
                $alreadyReturned = $alreadyReturnedMap[$item->id] ?? 0;
                $returnableQty = max(0, $baseQtyReceived - $alreadyReturned);
                $baseUnitCost = (float) $item->base_unit_cost > 0
                    ? round((float) $item->base_unit_cost, 2)
                    : round((float) $item->unit_cost / $conversionFactor, 2);

                return [
                    'id' => $item->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product?->name ?? "Produk #{$item->product_id}",
                    'barcode' => $item->product?->barcode ?? '-',
                    'base_unit' => $item->product?->base_unit ?: 'pcs',
                    'current_stock' => (int) ($item->product?->stock ?? 0),
                    'unit_name' => $item->unit_name ?: 'pcs',
                    'conversion_factor' => $conversionFactor,
                    'qty_received' => (int) $item->qty_received,
                    'base_qty_received' => $baseQtyReceived,
                    'already_returned_qty' => $alreadyReturned,
                    'returnable_qty' => $returnableQty,
                    'unit_cost' => round((float) $item->unit_cost, 2),
                    'base_unit_cost' => $baseUnitCost,
                    'batch_number' => $item->batch_number,
                    'expired_date' => $item->expired_date?->format('d M Y'),
                ];
            })->values()->all();

            $hasReturnable = collect($items)->contains(fn (array $i): bool => $i['returnable_qty'] > 0);

            return [
                'value' => $receipt->id,
                'label' => "{$receipt->receipt_number} — {$poNumber} ({$supplierName}) • {$receivedDate}",
                'id' => $receipt->id,
                'receipt_number' => $receipt->receipt_number,
                'received_date' => $receivedDate,
                'supplier_delivery_note' => $receipt->supplier_delivery_note,
                'purchase_order_id' => $receipt->purchase_order_id,
                'po_number' => $poNumber,
                'supplier_id' => $po?->supplier_id,
                'supplier_name' => $supplierName,
                'supplier_credit_balance' => round((float) ($po?->supplier?->credit_balance ?? 0), 2),
                'payable' => $payable ? [
                    'id' => $payable->id,
                    'payable_number' => $payable->payable_number,
                    'total_amount' => (float) $payable->total_amount,
                    'paid_amount' => (float) $payable->paid_amount,
                    'remaining_amount' => (float) $payable->remaining_amount,
                    'status' => $payable->status->value,
                    'status_label' => $payable->status->label(),
                ] : null,
                'has_returnable_items' => $hasReturnable,
                'items' => $items,
            ];
        })->values()->all();
    }
}
