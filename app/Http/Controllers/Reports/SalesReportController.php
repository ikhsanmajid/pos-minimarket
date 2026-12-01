<?php

namespace App\Http\Controllers\Reports;

use App\Enums\PaymentMethod;
use App\Enums\UserRoles;
use App\Http\Controllers\Controller;
use App\Http\Requests\Reports\ReportFilterRequest;
use App\Models\Catalog\Category;
use App\Models\Catalog\Product;
use App\Models\Users\User;
use App\Services\Reports\ReportExportService;
use App\Services\Reports\SalesReportService;
use App\Support\Query\TableQueryBuilder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SalesReportController extends Controller
{
    public function __construct(
        public SalesReportService $salesReportService,
        public ReportExportService $exportService,
    ) {}

    public function searchCashiers(Request $request): JsonResponse
    {
        Gate::authorize('reports.sales');

        $search = trim((string) $request->input('search', ''));
        $likeOperator = TableQueryBuilder::likeOperator();

        $users = User::query()
            ->where('role', '!=', UserRoles::Warehouse->value)
            ->when($search !== '', function ($q) use ($search, $likeOperator): void {
                $q->where(function ($sub) use ($search, $likeOperator): void {
                    $sub->where('name', $likeOperator, "%{$search}%")
                        ->orWhere('email', $likeOperator, "%{$search}%");
                });
            })
            ->orderBy('name')
            ->limit(20)
            ->get(['id', 'name', 'role']);

        return response()->json(
            $users->map(fn (User $user): array => [
                'value' => $user->id,
                'label' => $user->name,
            ])->values()
        );
    }

    public function index(ReportFilterRequest $request): Response
    {
        Gate::authorize('reports.sales');

        $filters = $request->validated();
        $data = $this->salesReportService->getReportData($filters, true);
        /** @var array{preset: string, start_date: string, end_date: string} $period */
        $period = $data['period'];

        return Inertia::render('POS/Reports/SalesReport', [
            ...$data,
            'filters' => [
                ...$filters,
                'preset' => $period['preset'],
                'start_date' => $period['start_date'],
                'end_date' => $period['end_date'],
            ],
            'options' => [
                'cashiers' => User::query()
                    ->where('role', '!=', UserRoles::Warehouse->value)
                    ->orderBy('name')
                    ->get(['id', 'name']),
                'categories' => Category::query()->where('is_active', true)->orderBy('name')->get(['id', 'name']),
                'products' => Product::query()->orderBy('name')->limit(200)->get(['id', 'name', 'barcode']),
                'paymentMethods' => array_map(
                    fn (PaymentMethod $m): array => ['value' => $m->value, 'label' => $m->label()],
                    PaymentMethod::cases()
                ),
            ],
        ]);
    }

    public function exportCsv(ReportFilterRequest $request): StreamedResponse
    {
        Gate::authorize('reports.sales');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->salesReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];
        /** @var Collection<int, array<string, mixed>> $products */
        $products = $data['products'];

        return $this->exportService->streamCsv(
            "laporan-penjualan-{$period['start_date']}-sd-{$period['end_date']}.csv",
            ['Barcode', 'Nama Produk', 'Kategori', 'Satuan', 'Jml Transaksi', 'Qty Terjual', 'Qty Retur', 'Total Diskon', 'Omzet Kotor', 'Total Retur', 'Omzet Bersih'],
            $this->exportService->yieldSalesCsvRows($products),
            $actor,
            'Laporan Penjualan',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }

    public function exportPdf(ReportFilterRequest $request): HttpResponse
    {
        Gate::authorize('reports.sales');

        /** @var User $actor */
        $actor = $request->user();
        $filters = $request->validated();
        $data = $this->salesReportService->getReportData($filters, false);
        /** @var array{start_date: string, end_date: string} $period */
        $period = $data['period'];

        return $this->exportService->downloadPdf(
            'pdf.sales-report',
            "laporan-penjualan-{$period['start_date']}-sd-{$period['end_date']}.pdf",
            $data,
            $actor,
            'Laporan Penjualan',
            'portrait',
            ['start_date' => $period['start_date'], 'end_date' => $period['end_date']]
        );
    }
}
