<?php

use App\Enums\FinancialAccountType;
use App\Enums\FinancialTransactionType;
use App\Enums\PaymentStatus;
use App\Enums\PurchaseOrderStatus;
use App\Enums\PurchaseReturnReason;
use App\Enums\PurchaseReturnSettlementType;
use App\Enums\PurchaseReturnStatus;
use App\Enums\ReceivingStatus;
use App\Enums\StockMovementType;
use App\Enums\UserRoles;
use App\Models\Catalog\Category;
use App\Models\Catalog\Product;
use App\Models\Finance\AccountPayable;
use App\Models\Finance\FinancialAccount;
use App\Models\Finance\FinancialTransaction;
use App\Models\Inventory\StockMovement;
use App\Models\Procurement\PurchaseOrder;
use App\Models\Procurement\PurchaseOrderItem;
use App\Models\Procurement\PurchaseOrderReceipt;
use App\Models\Procurement\PurchaseOrderReceiptItem;
use App\Models\Procurement\PurchaseReturn;
use App\Models\Procurement\Supplier;
use App\Models\Users\User;
use Spatie\Activitylog\Models\Activity;

/**
 * Helper untuk membuat skenario PO + LPB + AP yang siap diretur.
 *
 * @return array{
 *     admin: User,
 *     supervisor: User,
 *     warehouse: User,
 *     cashier: User,
 *     supplier: Supplier,
 *     product: Product,
 *     po: PurchaseOrder,
 *     receipt: PurchaseOrderReceipt,
 *     receiptItem: PurchaseOrderReceiptItem,
 *     payable: AccountPayable,
 *     account: FinancialAccount
 * }
 */
function createPurchaseReturnFixture(
    int $conversionFactor = 24,
    int $qtyReceived = 5,
    float $unitCost = 100000.0,
    int $initialStock = 120,
    float $payablePaidAmount = 0.0,
): array {
    $admin = User::factory()->create(['role' => UserRoles::Admin]);
    $supervisor = User::factory()->create(['role' => UserRoles::Supervisor]);
    $warehouse = User::factory()->create(['role' => UserRoles::Warehouse]);
    $cashier = User::factory()->create(['role' => UserRoles::Cashier]);

    $supplier = Supplier::create([
        'code' => 'SUP-TEST-'.fake()->unique()->numberBetween(100, 999),
        'name' => 'PT Distribusi Nusantara',
        'phone' => '081234567890',
        'payment_term_days' => 14,
        'credit_balance' => 0,
        'is_active' => true,
    ]);

    $category = Category::create([
        'name' => 'Minuman '.fake()->unique()->word(),
        'slug' => 'minuman-'.fake()->unique()->slug(),
    ]);

    $product = Product::create([
        'category_id' => $category->id,
        'barcode' => '899'.fake()->unique()->numerify('##########'),
        'name' => 'Air Mineral 600ml',
        'base_unit' => 'pcs',
        'buy_price' => round($unitCost / $conversionFactor, 2),
        'sell_price' => round(($unitCost / $conversionFactor) * 1.3, 2),
        'stock' => $initialStock,
        'min_stock' => 10,
    ]);

    $totalAmount = round($qtyReceived * $unitCost, 2);
    $remainingAmount = max(0.0, round($totalAmount - $payablePaidAmount, 2));
    $paymentStatus = match (true) {
        $remainingAmount <= 0.0 => PaymentStatus::Paid,
        $payablePaidAmount > 0.0 => PaymentStatus::Partial,
        default => PaymentStatus::Unpaid,
    };

    $po = PurchaseOrder::create([
        'supplier_id' => $supplier->id,
        'user_id' => $admin->id,
        'order_date' => now()->toDateString(),
        'status' => PurchaseOrderStatus::Approved,
        'receiving_status' => ReceivingStatus::Received,
        'payment_status' => $paymentStatus,
        'subtotal' => $totalAmount,
        'discount_amount' => 0,
        'tax_amount' => 0,
        'total_amount' => $totalAmount,
    ]);

    $poItem = PurchaseOrderItem::create([
        'purchase_order_id' => $po->id,
        'product_id' => $product->id,
        'unit_name' => $conversionFactor > 1 ? 'Karton' : 'pcs',
        'conversion_factor' => $conversionFactor,
        'quantity_ordered' => $qtyReceived,
        'quantity_received' => $qtyReceived,
        'base_qty_ordered' => $qtyReceived * $conversionFactor,
        'base_qty_received' => $qtyReceived * $conversionFactor,
        'unit_cost' => $unitCost,
        'net_unit_cost' => $unitCost,
        'subtotal' => $totalAmount,
    ]);

    $receipt = PurchaseOrderReceipt::create([
        'purchase_order_id' => $po->id,
        'supplier_delivery_note' => 'SJ-TEST-001',
        'received_date' => now()->toDateString(),
        'received_by' => $warehouse->id,
    ]);

    $receiptItem = PurchaseOrderReceiptItem::create([
        'purchase_order_receipt_id' => $receipt->id,
        'purchase_order_item_id' => $poItem->id,
        'product_id' => $product->id,
        'unit_name' => $conversionFactor > 1 ? 'Karton' : 'pcs',
        'conversion_factor' => $conversionFactor,
        'qty_received' => $qtyReceived,
        'free_qty_received' => 0,
        'base_qty_received' => $qtyReceived * $conversionFactor,
        'unit_cost' => $unitCost,
        'base_unit_cost' => round($unitCost / $conversionFactor, 2),
    ]);

    $payable = AccountPayable::create([
        'purchase_order_id' => $po->id,
        'supplier_id' => $supplier->id,
        'invoice_number' => 'INV-TEST-001',
        'total_amount' => $totalAmount,
        'paid_amount' => $payablePaidAmount,
        'remaining_amount' => $remainingAmount,
        'due_date' => now()->addDays(14)->toDateString(),
        'status' => $paymentStatus,
    ]);

    $account = FinancialAccount::create([
        'name' => 'Kas Utama Toko',
        'type' => FinancialAccountType::Cash,
        'opening_balance' => 1000000,
        'current_balance' => 1000000,
        'is_default' => true,
        'is_active' => true,
    ]);

    return compact(
        'admin',
        'supervisor',
        'warehouse',
        'cashier',
        'supplier',
        'product',
        'po',
        'receipt',
        'receiptItem',
        'payable',
        'account'
    );
}

it('deducts stock in base unit (pcs) from multi-uom receipt, records StockMovement, and deducts AccountPayable until Paid', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 24,
        qtyReceived: 5, // 5 karton = 120 pcs
        unitCost: 96000.0, // Rp 4.000 / pcs -> total 480.000
        initialStock: 120,
        payablePaidAmount: 440000.0, // remaining = 40.000
    );

    $response = $this->actingAs($fx['admin'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
        'reason' => PurchaseReturnReason::DamagedOnArrival->value,
        'notes' => '10 pcs botol bocor saat pengiriman',
        'save_as_draft' => false,
        'items' => [
            [
                'purchase_order_receipt_item_id' => $fx['receiptItem']->id,
                'qty' => 10, // 10 pcs @ Rp 4.000 = Rp 40.000
                'item_notes' => 'Kemasan penyok',
            ],
        ],
    ]);

    $nrb = PurchaseReturn::firstOrFail();
    $response->assertRedirect(route('pos.purchase-returns.show', $nrb->id));

    expect($nrb->status)->toBe(PurchaseReturnStatus::Completed)
        ->and((float) $nrb->total_return_amount)->toBe(40000.0)
        ->and((float) $nrb->payable_deducted_amount)->toBe(40000.0)
        ->and($nrb->approved_by)->toBe($fx['admin']->id)
        ->and($nrb->completed_at)->not->toBeNull();

    // Stok berkurang 10 pcs (120 - 10 = 110)
    $fx['product']->refresh();
    expect($fx['product']->stock)->toBe(110);

    // StockMovement tercatat dengan tipe purchase_return
    $movement = StockMovement::where('product_id', $fx['product']->id)
        ->where('type', StockMovementType::PurchaseReturn)
        ->first();
    expect($movement)->not->toBeNull()
        ->and($movement->qty_change)->toBe(-10)
        ->and($movement->stock_before)->toBe(120)
        ->and($movement->stock_after)->toBe(110)
        ->and($movement->reference_type)->toBe(PurchaseReturn::class)
        ->and($movement->reference_id)->toBe($nrb->id);

    // AccountPayable terpotong habis & berubah menjadi Paid
    $fx['payable']->refresh();
    $fx['po']->refresh();
    expect((float) $fx['payable']->total_amount)->toBe(440000.0)
        ->and((float) $fx['payable']->remaining_amount)->toBe(0.0)
        ->and($fx['payable']->status)->toBe(PaymentStatus::Paid)
        ->and($fx['po']->payment_status)->toBe(PaymentStatus::Paid);

    // Activity Log tercatat
    expect(Activity::forSubject($nrb)->count())->toBeGreaterThan(0);
});

it('rejects return when qty exceeds remaining returnable base_qty across NRBs or when stock is insufficient', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 10,
        qtyReceived: 5, // 50 pcs
        unitCost: 50000.0, // Rp 5.000 / pcs
        initialStock: 25, // stok tinggal 25 pcs
        payablePaidAmount: 0.0,
    );

    // 1. Gagal karena stok tidak cukup (retur 30 pcs > stok 25 pcs)
    $this->actingAs($fx['admin'])
        ->post(route('pos.purchase-returns.store'), [
            'purchase_order_receipt_id' => $fx['receipt']->id,
            'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
            'reason' => PurchaseReturnReason::QualityIssue->value,
            'items' => [
                ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 30],
            ],
        ])
        ->assertSessionHasErrors('items');

    expect(PurchaseReturn::count())->toBe(0);

    // Tambah stok agar cukup untuk uji akumulasi batas base_qty_received (50 pcs)
    $fx['product']->update(['stock' => 100]);

    // NRB pertama: retur 30 pcs (sukses)
    $this->actingAs($fx['admin'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
        'reason' => PurchaseReturnReason::WrongItem->value,
        'items' => [
            ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 30],
        ],
    ])->assertRedirect();

    // NRB kedua: coba retur 25 pcs lagi (total 55 > base_qty_received 50 pcs) -> ditolak
    $this->actingAs($fx['admin'])
        ->post(route('pos.purchase-returns.store'), [
            'purchase_order_receipt_id' => $fx['receipt']->id,
            'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
            'reason' => PurchaseReturnReason::WrongItem->value,
            'items' => [
                ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 25],
            ],
        ])
        ->assertSessionHasErrors('items');

    expect(PurchaseReturn::count())->toBe(1);
});

it('rejects reduce_payable when return amount exceeds remaining AccountPayable', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 1,
        qtyReceived: 5,
        unitCost: 100000.0,
        initialStock: 5,
        payablePaidAmount: 450000.0, // sisa hutang hanya 50.000
    );

    $this->actingAs($fx['admin'])
        ->post(route('pos.purchase-returns.store'), [
            'purchase_order_receipt_id' => $fx['receipt']->id,
            'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
            'reason' => PurchaseReturnReason::DamagedOnArrival->value,
            'items' => [
                ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 1], // 100.000 > 50.000
            ],
        ])
        ->assertSessionHasErrors('settlement_type');

    expect(PurchaseReturn::count())->toBe(0);
});

it('records cash_refund into FinancialAccount via FinanceService', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 1,
        qtyReceived: 4,
        unitCost: 75000.0,
        initialStock: 4,
        payablePaidAmount: 300000.0, // PO sudah lunas
    );

    $this->actingAs($fx['admin'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::CashRefund->value,
        'financial_account_id' => $fx['account']->id,
        'reason' => PurchaseReturnReason::NearExpiry->value,
        'items' => [
            ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 2], // 150.000
        ],
    ])->assertRedirect();

    $nrb = PurchaseReturn::firstOrFail();
    $fx['account']->refresh();
    $fx['product']->refresh();

    expect($nrb->status)->toBe(PurchaseReturnStatus::Completed)
        ->and((float) $nrb->refunded_amount)->toBe(150000.0)
        ->and((float) $fx['account']->current_balance)->toBe(1150000.0)
        ->and($fx['product']->stock)->toBe(2);

    $finTx = FinancialTransaction::where('reference_type', PurchaseReturn::class)
        ->where('reference_id', $nrb->id)
        ->first();
    expect($finTx)->not->toBeNull()
        ->and($finTx->type)->toBe(FinancialTransactionType::In)
        ->and((float) $finTx->amount)->toBe(150000.0);
});

it('records supplier_credit onto suppliers.credit_balance', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 1,
        qtyReceived: 4,
        unitCost: 50000.0,
        initialStock: 4,
        payablePaidAmount: 200000.0,
    );

    $this->actingAs($fx['supervisor'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::SupplierCredit->value,
        'reason' => PurchaseReturnReason::OverDelivery->value,
        'items' => [
            ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 3], // 150.000
        ],
    ])->assertRedirect();

    $nrb = PurchaseReturn::firstOrFail();
    $fx['supplier']->refresh();

    expect($nrb->status)->toBe(PurchaseReturnStatus::Completed)
        ->and((float) $nrb->credit_issued_amount)->toBe(150000.0)
        ->and((float) $fx['supplier']->credit_balance)->toBe(150000.0);
});

it('forces warehouse to create draft NRB and lets admin approve or cancel it', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 1,
        qtyReceived: 5,
        unitCost: 40000.0,
        initialStock: 5,
    );

    // Warehouse membuat NRB -> harus menjadi draft (stok belum berubah)
    $this->actingAs($fx['warehouse'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
        'reason' => PurchaseReturnReason::DamagedOnArrival->value,
        'save_as_draft' => false, // tetap dipaksa draft untuk role warehouse
        'items' => [
            ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 2],
        ],
    ])->assertRedirect();

    $nrb = PurchaseReturn::firstOrFail();
    $fx['product']->refresh();

    expect($nrb->status)->toBe(PurchaseReturnStatus::Draft)
        ->and($fx['product']->stock)->toBe(5);

    // Warehouse tidak boleh approve
    $this->actingAs($fx['warehouse'])
        ->post(route('pos.purchase-returns.approve', $nrb->id))
        ->assertForbidden();

    // Admin menyetujui draft -> selesai & stok berkurang
    $this->actingAs($fx['admin'])
        ->post(route('pos.purchase-returns.approve', $nrb->id))
        ->assertRedirect();

    $nrb->refresh();
    $fx['product']->refresh();
    expect($nrb->status)->toBe(PurchaseReturnStatus::Completed)
        ->and($fx['product']->stock)->toBe(3);

    // Buat draft kedua lalu batalkan oleh Admin
    $this->actingAs($fx['warehouse'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
        'reason' => PurchaseReturnReason::Other->value,
        'items' => [
            ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 1],
        ],
    ])->assertRedirect();

    $draft2 = PurchaseReturn::latest('id')->firstOrFail();
    $this->actingAs($fx['admin'])
        ->post(route('pos.purchase-returns.cancel', $draft2->id), ['reason' => 'Batal kirim'])
        ->assertRedirect();

    $draft2->refresh();
    expect($draft2->status)->toBe(PurchaseReturnStatus::Cancelled);
});

it('enforces PurchaseReturnPolicy for cashier and renders PDF successfully for authorized roles', function (): void {
    $fx = createPurchaseReturnFixture(
        conversionFactor: 1,
        qtyReceived: 2,
        unitCost: 50000.0,
        initialStock: 2,
    );

    // Cashier ditolak pada seluruh endpoint NRB
    $this->actingAs($fx['cashier'])->get(route('pos.purchase-returns.index'))->assertForbidden();
    $this->actingAs($fx['cashier'])->get(route('pos.purchase-returns.create'))->assertForbidden();

    // Buat NRB oleh Admin
    $this->actingAs($fx['admin'])->post(route('pos.purchase-returns.store'), [
        'purchase_order_receipt_id' => $fx['receipt']->id,
        'settlement_type' => PurchaseReturnSettlementType::ReducePayable->value,
        'reason' => PurchaseReturnReason::DamagedOnArrival->value,
        'items' => [
            ['purchase_order_receipt_item_id' => $fx['receiptItem']->id, 'qty' => 1],
        ],
    ])->assertRedirect();

    $nrb = PurchaseReturn::firstOrFail();

    $this->actingAs($fx['cashier'])->get(route('pos.purchase-returns.show', $nrb->id))->assertForbidden();
    $this->actingAs($fx['cashier'])->get(route('pos.purchase-returns.pdf', $nrb->id))->assertForbidden();

    // Admin & Warehouse dapat mencetak PDF (HTTP 200 + application/pdf)
    $pdfResponse = $this->actingAs($fx['admin'])->get(route('pos.purchase-returns.pdf', $nrb->id));
    $pdfResponse->assertOk();
    expect((string) $pdfResponse->headers->get('content-type'))->toContain('application/pdf');
});
