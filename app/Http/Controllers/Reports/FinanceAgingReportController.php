<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Requests\Reports\ReportFilterRequest;
use App\Models\Finance\FinancialAccount;
use App\Models\Procurement\Supplier;
use App\Models\Users\User;
use App\Services\Reports\FinanceReportService;
use App\Services\Reports\ReportExportService;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class FinanceAgingReportController extends Controller
{
    public function __construct(
        public FinanceReportService $financeReportService,
        public ReportExportService $exportService,
    ) {}

    public function index(ReportFilterRequest $request): Response
    {
        Gate::authorize('reports.finance');

        $filters = $request->validated();
        $data = $this->financeReportService->getReportData($filters, true);
        /** @var array{preset: string, start_date: string, end_date: string} $period */
        $period = $data['period'];

        return Inertia::render('POS/Reports/FinanceAgingReport', [
            ...$data,
            'filters' => [
                ...$filters,
                'preset' => $period['preset'],
                'start_date' => $period['start_date'],
                'end_date' => $period['end_date'],
            ],
            'options' => [
                'accounts' => FinancialAccount::query()->where('is_active', true)->orderBy('code')->get(['id', 'code', 'name']),
                'suppliers' => Supplier::query()->where('is_active', true)->orderBy('name')->get(['id', 'name']),
            ],
        ]);
    }

    public function exportCsv(ReportFilterRequest $request): StreamedResponse
    {
        Gate::authorize('reports.finance');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->financeReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];
        /** @var array<int, array<string, mixed>> $categories */
        $categories = $data['cashflowCategories'];
        /** @var Collection<int, array<string, mixed>> $overdue */
        $overdue = $data['overduePayables'];

        return $this->exportService->streamCsv(
            "laporan-keuangan-aging-{$period['start_date']}-sd-{$period['end_date']}.csv",
            ['Bagian', 'Kode / No Faktur', 'Kategori / Supplier', 'Tipe / Bucket Aging', 'Jml Transaksi', 'Pemasukan (Rp)', 'Pengeluaran / Sisa Hutang (Rp)', 'Jatuh Tempo', 'Hari Terlambat'],
            $this->exportService->yieldFinanceCsvRows($categories, $overdue),
            $actor,
            'Laporan Keuangan & Aging Hutang',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }

    public function exportPdf(ReportFilterRequest $request): HttpResponse
    {
        Gate::authorize('reports.finance');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->financeReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];

        return $this->exportService->downloadPdf(
            'pdf.finance-aging-report',
            "laporan-keuangan-aging-{$period['start_date']}-sd-{$period['end_date']}.pdf",
            $data,
            $actor,
            'Laporan Keuangan & Aging Hutang',
            'portrait',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }
}
