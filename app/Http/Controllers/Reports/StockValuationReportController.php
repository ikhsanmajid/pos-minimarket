<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Requests\Reports\ReportFilterRequest;
use App\Models\Catalog\Category;
use App\Models\Users\User;
use App\Services\Reports\ReportExportService;
use App\Services\Reports\StockReportService;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class StockValuationReportController extends Controller
{
    public function __construct(
        public StockReportService $stockReportService,
        public ReportExportService $exportService,
    ) {}

    public function index(ReportFilterRequest $request): Response
    {
        Gate::authorize('reports.stock');

        $filters = $request->validated();
        $data = $this->stockReportService->getReportData($filters, true);
        /** @var array{preset: string, start_date: string, end_date: string} $period */
        $period = $data['period'];

        return Inertia::render('POS/Reports/StockValuationReport', [
            ...$data,
            'filters' => [
                ...$filters,
                'preset' => $period['preset'],
                'start_date' => $period['start_date'],
                'end_date' => $period['end_date'],
            ],
            'options' => [
                'categories' => Category::query()->where('is_active', true)->orderBy('name')->get(['id', 'name']),
            ],
        ]);
    }

    public function exportCsv(ReportFilterRequest $request): StreamedResponse
    {
        Gate::authorize('reports.stock');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->stockReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];
        /** @var Collection<int, array<string, mixed>> $products */
        $products = $data['products'];

        return $this->exportService->streamCsv(
            "laporan-valuasi-stok-{$period['start_date']}-sd-{$period['end_date']}.csv",
            ['Barcode', 'Nama Produk', 'Kategori', 'Satuan', 'Stok Dasar', 'HPP Satuan', 'Harga Jual', 'Nilai Aset (HPP)', 'Potensi Nilai Jual', 'Qty Terjual', 'Klasifikasi'],
            $this->exportService->yieldStockCsvRows($products),
            $actor,
            'Laporan Valuasi & Pergerakan Stok',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }

    public function exportPdf(ReportFilterRequest $request): HttpResponse
    {
        Gate::authorize('reports.stock');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->stockReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];

        return $this->exportService->downloadPdf(
            'pdf.stock-valuation-report',
            "laporan-valuasi-stok-{$period['start_date']}-sd-{$period['end_date']}.pdf",
            $data,
            $actor,
            'Laporan Valuasi & Pergerakan Stok',
            'landscape',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }
}
