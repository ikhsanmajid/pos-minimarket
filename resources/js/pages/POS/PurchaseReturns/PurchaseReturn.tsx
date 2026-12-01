import React, { useEffect, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout'
import { DataTable, type DataTableColumn } from '@/components/dataTable'
import { DataTableSortHeader } from '@/components/dataTableSortHeader'
import DataTablePagination, { type PaginationMeta } from '@/components/dataTablePagination'
import { SummaryStatCard, SummaryStatGrid } from '@/components/SummaryStatCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { PageProps } from '@/types'
import { useAuth } from '@/hooks/use-auth'
import { toast } from 'react-toastify'
import {
    CheckCircle2,
    Eye,
    FileDown,
    Plus,
    Receipt,
    RotateCcw,
    Wallet,
} from 'lucide-react'
import PurchaseReturnController from '@/actions/App/Http/Controllers/Procurement/PurchaseReturnController'
import PurchaseOrderController from '@/actions/App/Http/Controllers/Procurement/PurchaseOrderController'
import PurchaseReturnSearch, {
    type PurchaseReturnFilters,
    type SelectOption,
    type SupplierOptionItem,
} from './component/PurchaseReturnSearch'
import {
    formatRupiah,
    nrbReasonBadgeConfig,
    nrbSettlementBadgeConfig,
    nrbStatusBadgeConfig,
} from './component/purchaseReturnUtils'

export interface PurchaseReturnRow {
    id: number
    return_number: string
    purchase_order_id: number
    po_number: string
    receipt_number: string
    supplier_id: number
    supplier_name: string
    status: string
    status_label: string
    settlement_type: string
    settlement_type_label: string
    reason: string
    reason_label: string
    items_count: number
    total_return_amount: number
    payable_deducted_amount: number
    refunded_amount: number
    credit_issued_amount: number
    creator_name: string
    approver_name: string | null
    created_at: string
    completed_at: string | null
}

interface PaginatedPurchaseReturns extends PaginationMeta {
    data: PurchaseReturnRow[]
}

interface PurchaseReturnSummary {
    total_returns: number
    draft_returns: number
    total_return_amount: number
    total_payable_deducted: number
    total_refunded_amount: number
    total_credit_issued: number
}

type PurchaseReturnPageProps = PageProps<{
    purchaseReturns: PaginatedPurchaseReturns
    filters: PurchaseReturnFilters
    summary: PurchaseReturnSummary
    suppliers: SupplierOptionItem[]
    statusOptions: SelectOption[]
    reasonOptions: SelectOption[]
    settlementOptions: SelectOption[]
    canCreate: boolean
}>

interface GetColumnsOptions {
    from: number | null
    filters: PurchaseReturnFilters
    onSort: (field: string) => void
}

const getColumns = ({ from, filters, onSort }: GetColumnsOptions): DataTableColumn<PurchaseReturnRow>[] => [
    {
        id: 'no',
        header: 'No',
        cell: (info) => (
            <span className="font-mono text-xs text-muted-foreground">
                {(from ?? 1) + info.row.index}
            </span>
        ),
        size: 55,
    },
    {
        accessorKey: 'return_number',
        header: () => (
            <DataTableSortHeader
                label="No. NRB"
                field="return_number"
                tableSort={filters.table_sort}
                tableDirection={filters.table_direction}
                toolbarSort={filters.sort}
                toolbarDirection={filters.direction}
                onSort={onSort}
            />
        ),
        cell: (info) => {
            const row = info.row.original
            return (
                <div className="flex flex-col py-0.5 min-w-0">
                    <Link
                        href={PurchaseReturnController.show.url(row.id)}
                        className="font-mono text-xs font-bold text-primary hover:underline truncate"
                    >
                        {row.return_number}
                    </Link>
                    <span className="text-[11px] text-muted-foreground font-mono truncate">
                        {row.created_at}
                    </span>
                </div>
            )
        },
        size: 185,
    },
    {
        id: 'reference',
        header: 'Ref. PO / LPB',
        cell: (info) => {
            const row = info.row.original
            return (
                <div className="flex flex-col py-0.5 min-w-0">
                    <Link
                        href={PurchaseOrderController.show.url(row.purchase_order_id)}
                        className="font-mono text-xs font-semibold text-foreground hover:text-primary hover:underline truncate"
                    >
                        {row.po_number}
                    </Link>
                    <span className="text-[11px] text-muted-foreground font-mono truncate">
                        LPB: {row.receipt_number}
                    </span>
                </div>
            )
        },
        size: 175,
    },
    {
        accessorKey: 'supplier_name',
        header: 'Supplier',
        cell: (info) => {
            const row = info.row.original
            return (
                <div className="flex flex-col py-0.5 min-w-0">
                    <span className="text-sm font-medium text-foreground truncate">{row.supplier_name}</span>
                    <span className="text-[11px] text-muted-foreground truncate">
                        {row.items_count} item • Oleh: {row.creator_name}
                    </span>
                </div>
            )
        },
        size: 210,
    },
    {
        accessorKey: 'reason',
        header: () => (
            <DataTableSortHeader
                label="Alasan"
                field="reason"
                tableSort={filters.table_sort}
                tableDirection={filters.table_direction}
                toolbarSort={filters.sort}
                toolbarDirection={filters.direction}
                onSort={onSort}
            />
        ),
        cell: (info) => {
            const row = info.row.original
            const cfg = nrbReasonBadgeConfig[row.reason] ?? { label: row.reason_label, className: '' }
            return (
                <Badge variant="outline" className={`text-[11px] ${cfg.className}`}>
                    {cfg.label}
                </Badge>
            )
        },
        size: 165,
    },
    {
        accessorKey: 'settlement_type',
        header: () => (
            <DataTableSortHeader
                label="Penyelesaian"
                field="settlement_type"
                tableSort={filters.table_sort}
                tableDirection={filters.table_direction}
                toolbarSort={filters.sort}
                toolbarDirection={filters.direction}
                onSort={onSort}
            />
        ),
        cell: (info) => {
            const row = info.row.original
            const cfg = nrbSettlementBadgeConfig[row.settlement_type] ?? {
                label: row.settlement_type_label,
                className: '',
            }
            return (
                <Badge variant="outline" className={`text-[11px] ${cfg.className}`}>
                    {cfg.label}
                </Badge>
            )
        },
        size: 145,
    },
    {
        accessorKey: 'status',
        header: () => (
            <DataTableSortHeader
                label="Status"
                field="status"
                tableSort={filters.table_sort}
                tableDirection={filters.table_direction}
                toolbarSort={filters.sort}
                toolbarDirection={filters.direction}
                onSort={onSort}
            />
        ),
        cell: (info) => {
            const row = info.row.original
            const cfg = nrbStatusBadgeConfig[row.status] ?? { label: row.status_label, className: '' }
            return (
                <Badge variant="outline" className={`text-[11px] ${cfg.className}`}>
                    {cfg.label}
                </Badge>
            )
        },
        size: 115,
    },
    {
        accessorKey: 'total_return_amount',
        header: () => (
            <div className="flex justify-end">
                <DataTableSortHeader
                    label="Nilai Retur"
                    field="total_return_amount"
                    tableSort={filters.table_sort}
                    tableDirection={filters.table_direction}
                    toolbarSort={filters.sort}
                    toolbarDirection={filters.direction}
                    onSort={onSort}
                />
            </div>
        ),
        cell: (info) => (
            <div className="text-right font-mono text-xs font-semibold text-foreground">
                {formatRupiah(info.getValue<number>())}
            </div>
        ),
        size: 140,
    },
    {
        id: 'actions',
        header: () => <span className="text-right block w-full pr-2">Aksi</span>,
        cell: (info) => {
            const row = info.row.original
            return (
                <div className="flex items-center justify-end gap-1 pr-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        render={
                            <Link href={PurchaseReturnController.show.url(row.id)} title="Lihat Detail NRB">
                                <Eye className="h-4 w-4" />
                            </Link>
                        }
                    />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        render={
                            <a
                                href={PurchaseReturnController.printPdf.url(row.id)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Cetak PDF NRB"
                            >
                                <FileDown className="h-4 w-4" />
                            </a>
                        }
                    />
                </div>
            )
        },
        size: 80,
    },
]

export default function PurchaseReturn() {
    const {
        purchaseReturns,
        filters,
        summary,
        suppliers,
        statusOptions,
        reasonOptions,
        settlementOptions,
        canCreate,
    } = usePage<PurchaseReturnPageProps>().props

    const { flash } = useAuth()
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (flash?.success) toast.success(flash.success)
        if (flash?.error) toast.error(flash.error)
    }, [flash?.success, flash?.error])

    useEffect(() => {
        const removeStart = router.on('start', () => setIsLoading(true))
        const removeFinish = router.on('finish', () => setIsLoading(false))

        return () => {
            removeStart()
            removeFinish()
        }
    }, [])

    const handleSort = (field: string) => {
        if (filters.sort === field) {
            return
        }

        const isCurrent = filters.table_sort === field
        let nextSort: string | undefined = field
        let nextDirection: 'asc' | 'desc' | undefined = 'asc'

        if (isCurrent) {
            if (filters.table_direction === 'asc') {
                nextDirection = 'desc'
            } else if (filters.table_direction === 'desc') {
                nextSort = undefined
                nextDirection = undefined
            }
        }

        router.visit(
            PurchaseReturnController.index({
                mergeQuery: {
                    table_sort: nextSort,
                    table_direction: nextDirection,
                    page: 1,
                },
            }),
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        )
    }

    const columns = React.useMemo(
        () =>
            getColumns({
                from: purchaseReturns.from,
                filters,
                onSort: handleSort,
            }),
        [purchaseReturns.from, filters]
    )

    return (
        <div className="w-full min-w-0 space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-foreground">
                        Retur Pembelian ke Supplier (NRB)
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Kelola Nota Retur Barang ke supplier, pemotongan hutang (AP), refund dana, dan saldo kredit
                        supplier.
                    </p>
                </div>

                {canCreate && (
                    <Button
                        render={
                            <Link
                                href={PurchaseReturnController.create.url()}
                                className="inline-flex items-center gap-1.5"
                            >
                                <Plus className="h-4 w-4" />
                                Buat Retur (NRB)
                            </Link>
                        }
                    />
                )}
            </div>

            {/* 4 KPI Summary Cards */}
            <SummaryStatGrid>
                <SummaryStatCard
                    title="Total NRB Selesai"
                    value={summary.total_returns ?? 0}
                    icon={CheckCircle2}
                    variant="emerald"
                    subInfo={
                        (summary.draft_returns ?? 0) > 0
                            ? `${summary.draft_returns} draft menunggu ACC`
                            : 'Semua terproses'
                    }
                    isLoading={isLoading}
                />
                <SummaryStatCard
                    title="Total Nilai Retur"
                    value={formatRupiah(summary.total_return_amount ?? 0)}
                    icon={RotateCcw}
                    variant="rose"
                    subInfo="Akumulasi NRB selesai"
                    isLoading={isLoading}
                />
                <SummaryStatCard
                    title="Total Potong Hutang"
                    value={formatRupiah(summary.total_payable_deducted ?? 0)}
                    icon={Receipt}
                    variant="blue"
                    subInfo="Pengurangan Account Payable"
                    isLoading={isLoading}
                />
                <SummaryStatCard
                    title="Total Refund & Kredit"
                    value={formatRupiah((summary.total_refunded_amount ?? 0) + (summary.total_credit_issued ?? 0))}
                    icon={Wallet}
                    variant="violet"
                    subInfo={`Refund ${formatRupiah(summary.total_refunded_amount ?? 0)} • Kredit ${formatRupiah(summary.total_credit_issued ?? 0)}`}
                    isLoading={isLoading}
                />
            </SummaryStatGrid>

            {/* Filter Toolbar */}
            <PurchaseReturnSearch
                filters={filters}
                suppliers={suppliers}
                statusOptions={statusOptions}
                reasonOptions={reasonOptions}
                settlementOptions={settlementOptions}
                routeUrl={PurchaseReturnController.index}
                isLoading={isLoading}
            />

            {/* DataTable */}
            <div className="space-y-3">
                <DataTable
                    columns={columns}
                    data={purchaseReturns.data}
                    tableKey="purchase-returns-table"
                    isLoading={isLoading}
                    emptyMessage="Belum ada dokumen Nota Retur Barang (NRB)."
                />
                <DataTablePagination
                    meta={purchaseReturns}
                    routeUrl={PurchaseReturnController.index}
                    isLoading={isLoading}
                />
            </div>
        </div>
    )
}

PurchaseReturn.layout = (page: React.ReactNode) => (
    <AuthenticatedLayout>{page}</AuthenticatedLayout>
)
