<?php

namespace App\Http\Controllers\Procurement;

use App\Http\Controllers\Controller;
use App\Http\Requests\Procurement\ReceivePurchaseOrderRequest;
use App\Models\Procurement\PurchaseOrder;
use App\Models\Procurement\PurchaseOrderReceipt;
use App\Models\Users\User;
use App\Services\Documents\DocumentPdfService;
use App\Services\Procurement\GoodsReceiptService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\Gate;

class GoodsReceiptController extends Controller
{
    public function __construct(
        public GoodsReceiptService $receiptService,
        public DocumentPdfService $pdfService,
    ) {}

    public function store(ReceivePurchaseOrderRequest $request, PurchaseOrder $purchaseOrder): RedirectResponse
    {
        /** @var User $actor */
        $actor = $request->user();

        /** @var array{supplier_delivery_note?: string|null, received_date?: string|null, notes?: string|null, items: array<int, array{purchase_order_item_id: int, receive_now_qty: int, free_qty_received?: int|null, batch_number?: string|null, expired_date?: string|null}>} $validated */
        $validated = $request->validated();

        $receipt = $this->receiptService->receiveGoods($purchaseOrder, $validated, $actor);

        return back()->with('success', "Penerimaan barang {$receipt->receipt_number} berhasil dicatat. Stok, HPP rata-rata, dan kartu stok telah diperbarui.");
    }

    public function downloadPdf(PurchaseOrder $purchaseOrder, PurchaseOrderReceipt $receipt): HttpResponse
    {
        Gate::authorize('view', $purchaseOrder);

        abort_unless((int) $receipt->purchase_order_id === (int) $purchaseOrder->id, 404);

        $receipt->load(['purchaseOrder.supplier', 'receivedBy', 'items.product']);

        return $this->pdfService->download(
            view: 'pdf.goods-receipt',
            filename: "{$receipt->receipt_number}.pdf",
            data: [
                'purchaseOrder' => $purchaseOrder,
                'receipt' => $receipt,
            ],
        );
    }
}
