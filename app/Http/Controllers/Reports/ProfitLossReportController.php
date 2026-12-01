<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Requests\Reports\ReportFilterRequest;
use App\Models\Catalog\Category;
use App\Models\Catalog\Product;
use App\Models\Users\User;
use App\Services\Reports\ProfitLossReportService;
use App\Services\Reports\ReportExportService;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProfitLossReportController extends Controller
{
    public function __construct(
        public ProfitLossReportService $profitLossReportService,
        public ReportExportService $exportService,
    ) {}

    public function index(ReportFilterRequest $request): Response
    {
        Gate::authorize('reports.profit-loss');

        $filters = $request->validated();
        $data = $this->profitLossReportService->getReportData($filters, true);
        /** @var array{preset: string, start_date: string, end_date: string} $period */
        $period = $data['period'];

        return Inertia::render('POS/Reports/ProfitLossReport', [
            ...$data,
            'filters' => [
                ...$filters,
                'preset' => $period['preset'],
                'start_date' => $period['start_date'],
                'end_date' => $period['end_date'],
            ],
            'options' => [
                'categories' => Category::query()->where('is_active', true)->orderBy('name')->get(['id', 'name']),
                'products' => Product::query()->orderBy('name')->limit(200)->get(['id', 'name', 'barcode']),
            ],
        ]);
    }

    public function exportCsv(ReportFilterRequest $request): StreamedResponse
    {
        Gate::authorize('reports.profit-loss');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->profitLossReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];
        /** @var Collection<int, array<string, mixed>> $products */
        $products = $data['products'];

        return $this->exportService->streamCsv(
            "laporan-laba-kotor-{$period['start_date']}-sd-{$period['end_date']}.csv",
            ['Barcode', 'Nama Produk', 'Kategori', 'Satuan', 'Qty Terjual', 'Qty Retur', 'Omzet Bersih', 'HPP Bersih', 'Laba Kotor', 'Margin (%)'],
            $this->exportService->yieldProfitLossCsvRows($products),
            $actor,
            'Laporan Laba Kotor (HPP)',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }

    public function exportPdf(ReportFilterRequest $request): HttpResponse
    {
        Gate::authorize('reports.profit-loss');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->profitLossReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];

        return $this->exportService->downloadPdf(
            'pdf.profit-loss-report',
            "laporan-laba-kotor-{$period['start_date']}-sd-{$period['end_date']}.pdf",
            $data,
            $actor,
            'Laporan Laba Kotor (HPP)',
            'portrait',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }
}
