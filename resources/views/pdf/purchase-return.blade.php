<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Nota Retur Barang {{ $purchaseReturn->return_number }}</title>
    <style>
        @page { margin: 24px 28px; }
        * { box-sizing: border-box; }
        body { font-family: DejaVu Sans, Arial, Helvetica, sans-serif; font-size: 10.5px; color: #1f2937; line-height: 1.45; margin: 0; padding: 0; }
        .text-right { text-align: right; }
        .text-center { text-align: center; }
        .text-left { text-align: left; }
        .text-muted { color: #6b7280; }
        .font-bold { font-weight: bold; }
        .header-table { width: 100%; border-collapse: collapse; border-bottom: 2px solid #111827; padding-bottom: 12px; margin-bottom: 14px; }
        .company-name { font-size: 18px; font-weight: bold; color: #111827; margin: 0 0 2px 0; }
        .doc-title { font-size: 14px; font-weight: bold; color: #b91c1c; letter-spacing: 0.4px; margin: 0; }
        .doc-number { font-size: 13px; font-weight: bold; color: #111827; margin: 3px 0 4px 0; }
        .badge { display: inline-block; padding: 2px 7px; border-radius: 3px; font-size: 8.5px; font-weight: bold; text-transform: uppercase; border: 1px solid #d1d5db; background-color: #f3f4f6; color: #374151; }
        .badge-completed { background-color: #d1fae5; color: #065f46; border-color: #6ee7b7; }
        .badge-draft { background-color: #fef3c7; color: #92400e; border-color: #fcd34d; }
        .badge-cancelled { background-color: #ffe4e6; color: #9f1239; border-color: #fda4af; }
        .info-table { width: 100%; margin-bottom: 14px; border-collapse: collapse; }
        .info-box { vertical-align: top; width: 50%; border: 1px solid #e5e7eb; background-color: #f9fafb; padding: 9px 11px; }
        .info-box-title { font-size: 9px; font-weight: bold; text-transform: uppercase; color: #6b7280; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; margin-bottom: 6px; }
        .meta-row { width: 100%; border-collapse: collapse; }
        .meta-row td { padding: 1.5px 0; vertical-align: top; }
        .meta-label { width: 118px; color: #6b7280; }
        .items-table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
        .items-table thead th { background-color: #991b1b; color: #ffffff; font-size: 9.5px; font-weight: bold; padding: 6px 7px; border: 1px solid #991b1b; }
        .items-table tbody td { padding: 6px 7px; border: 1px solid #e5e7eb; vertical-align: top; }
        .items-table tbody tr:nth-child(even) { background-color: #f9fafb; }
        .summary-layout { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .notes-col { width: 52%; vertical-align: top; padding-right: 14px; }
        .totals-col { width: 48%; vertical-align: top; }
        .notes-box { border: 1px solid #e5e7eb; background-color: #f9fafb; padding: 9px 11px; min-height: 76px; }
        .totals-table { width: 100%; border-collapse: collapse; }
        .totals-table td { padding: 5px 8px; border-bottom: 1px solid #e5e7eb; }
        .totals-table tr.grand-total td { border-top: 2px solid #111827; border-bottom: 2px solid #111827; background-color: #f3f4f6; font-size: 11.5px; font-weight: bold; color: #111827; padding: 7px 8px; }
        .signature-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .signature-table td { width: 50%; text-align: center; vertical-align: top; padding: 0 24px; }
        .signature-space { height: 54px; }
        .signature-line { border-top: 1px solid #9ca3af; padding-top: 4px; font-weight: bold; }
        .footer { margin-top: 20px; border-top: 1px solid #e5e7eb; padding-top: 6px; font-size: 8.5px; color: #9ca3af; text-align: right; }
    </style>
</head>
<body>
    @php
        $formatRupiah = fn ($val) => 'Rp ' . number_format((float) $val, 0, ',', '.');
        $storeName = $storeSettings->store_name ?: config('app.name', 'POS Minimarket');
    @endphp

    <table class="header-table">
        <tr>
            <td style="width: 55%; vertical-align: top;">
                <p class="company-name">{{ $storeName }}</p>
                @if($storeSettings->store_address)
                    <div class="text-muted" style="font-size: 9px;">{{ $storeSettings->store_address }}</div>
                @endif
                @if($storeSettings->store_phone)
                    <div class="text-muted" style="font-size: 9px;">Telp: {{ $storeSettings->store_phone }}</div>
                @endif
            </td>
            <td style="width: 45%; vertical-align: top;" class="text-right">
                <p class="doc-title">NOTA RETUR BARANG (NRB)</p>
                <p class="doc-number">{{ $purchaseReturn->return_number }}</p>
                <span class="badge badge-{{ $purchaseReturn->status->value }}">{{ $purchaseReturn->status->label() }}</span>
            </td>
        </tr>
    </table>

    <table class="info-table">
        <tr>
            <td class="info-box" style="border-right: none;">
                <div class="info-box-title">Dokumen Referensi</div>
                <table class="meta-row">
                    <tr><td class="meta-label">No. PO</td><td class="font-bold">: {{ $purchaseReturn->purchaseOrder?->po_number ?? '-' }}</td></tr>
                    <tr><td class="meta-label">No. LPB Asal</td><td class="font-bold">: {{ $purchaseReturn->receipt?->receipt_number ?? '-' }}</td></tr>
                    <tr><td class="meta-label">Tanggal Retur</td><td>: {{ $purchaseReturn->created_at?->format('d M Y H:i') ?? '-' }}</td></tr>
                    <tr><td class="meta-label">Alasan Retur</td><td>: {{ $purchaseReturn->reason->label() }}</td></tr>
                    <tr><td class="meta-label">Penyelesaian</td><td class="font-bold">: {{ $purchaseReturn->settlement_type->label() }}</td></tr>
                </table>
            </td>
            <td class="info-box">
                <div class="info-box-title">Informasi Supplier</div>
                <table class="meta-row">
                    <tr><td class="meta-label">Supplier</td><td class="font-bold">: {{ $purchaseReturn->supplier?->name ?? '-' }}</td></tr>
                    <tr><td class="meta-label">Kode Supplier</td><td>: {{ $purchaseReturn->supplier?->code ?? '-' }}</td></tr>
                    <tr><td class="meta-label">Kontak Person</td><td>: {{ $purchaseReturn->supplier?->contact_person ?? '-' }}</td></tr>
                    <tr><td class="meta-label">Telepon</td><td>: {{ $purchaseReturn->supplier?->phone ?? '-' }}</td></tr>
                    <tr><td class="meta-label">Dibuat / Disetujui</td><td>: {{ $purchaseReturn->creator?->name ?? '-' }} / {{ $purchaseReturn->approver?->name ?? '-' }}</td></tr>
                </table>
            </td>
        </tr>
    </table>

    <table class="items-table">
        <thead>
            <tr>
                <th style="width: 5%;" class="text-center">No</th>
                <th style="width: 34%;" class="text-left">Produk</th>
                <th style="width: 14%;" class="text-center">Qty Retur</th>
                <th style="width: 14%;" class="text-center">Stok Dasar</th>
                <th style="width: 16%;" class="text-right">Harga Beli</th>
                <th style="width: 17%;" class="text-right">Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($purchaseReturn->items as $index => $item)
                <tr>
                    <td class="text-center">{{ $index + 1 }}</td>
                    <td>
                        <div class="font-bold">{{ $item->product?->name ?? 'Produk Dihapus' }}</div>
                        <div class="text-muted" style="font-size: 9px;">
                            1 {{ $item->unit_name_snapshot }} = {{ $item->conversion_factor }} {{ $item->product?->base_unit ?: 'pcs' }}
                            @if($item->item_notes)
                                &bull; {{ $item->item_notes }}
                            @endif
                        </div>
                    </td>
                    <td class="text-center font-bold">{{ number_format((int) $item->qty, 0, ',', '.') }} {{ $item->unit_name_snapshot }}</td>
                    <td class="text-center">{{ number_format((int) $item->base_qty, 0, ',', '.') }} {{ $item->product?->base_unit ?: 'pcs' }}</td>
                    <td class="text-right">{{ $formatRupiah($item->unit_cost_snapshot) }}</td>
                    <td class="text-right font-bold">{{ $formatRupiah($item->subtotal) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <table class="summary-layout">
        <tr>
            <td class="notes-col">
                <div class="notes-box">
                    <div class="info-box-title">Catatan Retur</div>
                    <div style="white-space: pre-line;">{{ $purchaseReturn->notes ?: 'Tidak ada catatan tambahan.' }}</div>
                </div>
            </td>
            <td class="totals-col">
                <table class="totals-table">
                    <tr>
                        <td class="text-muted">Potong Hutang Supplier</td>
                        <td class="text-right">{{ $formatRupiah($purchaseReturn->payable_deducted_amount) }}</td>
                    </tr>
                    <tr>
                        <td class="text-muted">Pengembalian Dana{{ $purchaseReturn->financialAccount ? ' (' . $purchaseReturn->financialAccount->name . ')' : '' }}</td>
                        <td class="text-right">{{ $formatRupiah($purchaseReturn->refunded_amount) }}</td>
                    </tr>
                    <tr>
                        <td class="text-muted">Kredit Supplier</td>
                        <td class="text-right">{{ $formatRupiah($purchaseReturn->credit_issued_amount) }}</td>
                    </tr>
                    <tr class="grand-total">
                        <td>TOTAL NILAI RETUR</td>
                        <td class="text-right">{{ $formatRupiah($purchaseReturn->total_return_amount) }}</td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>

    <table class="signature-table">
        <tr>
            <td>
                <div class="text-muted">Diserahkan Oleh (Pihak Toko),</div>
                <div class="signature-space"></div>
                <div class="signature-line">{{ $purchaseReturn->approver?->name ?? $purchaseReturn->creator?->name ?? 'Petugas Toko' }}</div>
            </td>
            <td>
                <div class="text-muted">Diterima Oleh (Kurir / Sales Supplier),</div>
                <div class="signature-space"></div>
                <div class="signature-line">{{ $purchaseReturn->supplier?->name ?? 'Supplier' }}</div>
            </td>
        </tr>
    </table>

    <div class="footer">Dicetak pada {{ now()->format('d M Y H:i') }} &bull; {{ $storeName }}</div>
</body>
</html>
