import * as React from 'react'
import { router } from '@inertiajs/react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Loader2, Search, X } from 'lucide-react'
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder'
import SelectSupplierAsync, {
    type SupplierOption,
} from '@/pages/POS/PurchaseOrders/component/SelectSupplierAsync'

export interface PurchaseReturnFilters {
    search?: string
    supplier_id?: string
    status?: string
    reason?: string
    settlement_type?: string
    date_from?: string
    date_to?: string
    sort?: string
    direction?: string
    table_sort?: string
    table_direction?: string
}

export interface SelectOption {
    value: string
    label: string
}

export interface SupplierOptionItem {
    id: number
    code: string | null
    name: string
}

const TABLE_SORT_LABELS: Record<string, string> = {
    return_number: 'No. NRB',
    total_return_amount: 'Nilai Retur',
    status: 'Status',
    reason: 'Alasan',
    settlement_type: 'Penyelesaian',
    created_at: 'Tanggal Dibuat',
    completed_at: 'Tanggal Selesai',
}

const SORT_OPTIONS: SelectOption[] = [
    { value: 'default', label: 'Urutan: Default' },
    { value: 'created_at_desc', label: 'Tanggal Terbaru' },
    { value: 'created_at_asc', label: 'Tanggal Terlama' },
    { value: 'total_return_amount_desc', label: 'Nilai Retur (Tertinggi)' },
    { value: 'total_return_amount_asc', label: 'Nilai Retur (Terendah)' },
    { value: 'return_number_asc', label: 'No. NRB (A → Z)' },
    { value: 'return_number_desc', label: 'No. NRB (Z → A)' },
]

interface PurchaseReturnSearchProps {
    filters: PurchaseReturnFilters
    suppliers: SupplierOptionItem[]
    statusOptions: SelectOption[]
    reasonOptions: SelectOption[]
    settlementOptions: SelectOption[]
    routeUrl: (options?: RouteQueryOptions) => RouteDefinition<'get'>
    isLoading?: boolean
}

export default function PurchaseReturnSearch({
    filters,
    suppliers,
    statusOptions,
    reasonOptions,
    settlementOptions,
    routeUrl,
    isLoading = false,
}: PurchaseReturnSearchProps) {
    const [search, setSearch] = React.useState(filters.search ?? '')
    const [supplierId, setSupplierId] = React.useState(filters.supplier_id ?? 'all')
    const [status, setStatus] = React.useState(filters.status ?? 'all')
    const [reason, setReason] = React.useState(filters.reason ?? 'all')
    const [settlementType, setSettlementType] = React.useState(filters.settlement_type ?? 'all')
    const [dateFrom, setDateFrom] = React.useState(filters.date_from ?? '')
    const [dateTo, setDateTo] = React.useState(filters.date_to ?? '')
    const isFirstRender = React.useRef(true)

    React.useEffect(() => {
        setSearch(filters.search ?? '')
        setSupplierId(filters.supplier_id ?? 'all')
        setStatus(filters.status ?? 'all')
        setReason(filters.reason ?? 'all')
        setSettlementType(filters.settlement_type ?? 'all')
        setDateFrom(filters.date_from ?? '')
        setDateTo(filters.date_to ?? '')
    }, [
        filters.search,
        filters.supplier_id,
        filters.status,
        filters.reason,
        filters.settlement_type,
        filters.date_from,
        filters.date_to,
    ])

    React.useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false
            return
        }

        const timeout = setTimeout(() => {
            applyFilters({ searchVal: search })
        }, 300)

        return () => clearTimeout(timeout)
    }, [search])

    const applyFilters = (
        overrides: {
            searchVal?: string
            supplierIdVal?: string
            statusVal?: string
            reasonVal?: string
            settlementVal?: string
            dateFromVal?: string
            dateToVal?: string
        } = {}
    ) => {
        const sVal = overrides.searchVal !== undefined ? overrides.searchVal : search
        const supVal = overrides.supplierIdVal !== undefined ? overrides.supplierIdVal : supplierId
        const stVal = overrides.statusVal !== undefined ? overrides.statusVal : status
        const rVal = overrides.reasonVal !== undefined ? overrides.reasonVal : reason
        const setVal = overrides.settlementVal !== undefined ? overrides.settlementVal : settlementType
        const dfVal = overrides.dateFromVal !== undefined ? overrides.dateFromVal : dateFrom
        const dtVal = overrides.dateToVal !== undefined ? overrides.dateToVal : dateTo

        router.visit(
            routeUrl({
                mergeQuery: {
                    search: sVal || undefined,
                    supplier_id: supVal !== 'all' ? supVal : undefined,
                    status: stVal !== 'all' ? stVal : undefined,
                    reason: rVal !== 'all' ? rVal : undefined,
                    settlement_type: setVal !== 'all' ? setVal : undefined,
                    date_from: dfVal || undefined,
                    date_to: dtVal || undefined,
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

    const handleSortChange = (val: string | null) => {
        if (val == null) return

        let sortVal: string | undefined
        let directionVal: string | undefined

        if (val !== 'default') {
            if (val.endsWith('_asc')) {
                sortVal = val.slice(0, -4)
                directionVal = 'asc'
            } else if (val.endsWith('_desc')) {
                sortVal = val.slice(0, -5)
                directionVal = 'desc'
            }
        }

        const shouldClearTableSort = Boolean(sortVal && filters.table_sort === sortVal)

        router.visit(
            routeUrl({
                mergeQuery: {
                    sort: sortVal,
                    direction: directionVal,
                    ...(shouldClearTableSort
                        ? { table_sort: undefined, table_direction: undefined }
                        : {}),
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

    const handleClearTableSort = () => {
        router.visit(
            routeUrl({
                mergeQuery: {
                    table_sort: undefined,
                    table_direction: undefined,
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

    const handleReset = () => {
        setSearch('')
        setSupplierId('all')
        setStatus('all')
        setReason('all')
        setSettlementType('all')
        setDateFrom('')
        setDateTo('')

        router.visit(
            routeUrl({
                mergeQuery: {
                    search: undefined,
                    supplier_id: undefined,
                    status: undefined,
                    reason: undefined,
                    settlement_type: undefined,
                    date_from: undefined,
                    date_to: undefined,
                    sort: undefined,
                    direction: undefined,
                    table_sort: undefined,
                    table_direction: undefined,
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

    const currentSortKey =
        filters.sort && filters.direction ? `${filters.sort}_${filters.direction}` : 'default'
    const isSorted = currentSortKey !== 'default'
    const isTableSorted = Boolean(filters.table_sort && filters.table_direction)

    const activeFilterCount = [
        Boolean(search),
        supplierId !== 'all',
        status !== 'all',
        reason !== 'all',
        settlementType !== 'all',
        Boolean(dateFrom),
        Boolean(dateTo),
        isSorted,
        isTableSorted,
    ].filter(Boolean).length

    const statusItems = React.useMemo(
        () => [{ value: 'all', label: 'Semua Status' }, ...statusOptions],
        [statusOptions]
    )

    const settlementItems = React.useMemo(
        () => [{ value: 'all', label: 'Semua Penyelesaian' }, ...settlementOptions],
        [settlementOptions]
    )

    const reasonItems = React.useMemo(
        () => [{ value: 'all', label: 'Semua Alasan' }, ...reasonOptions],
        [reasonOptions]
    )

    const supplierOptions = React.useMemo<SupplierOption[]>(
        () =>
            suppliers.map((s) => ({
                value: s.id,
                label: s.code ? `${s.name} (${s.code})` : s.name,
            })),
        [suppliers]
    )

    return (
        <div className="mb-4 space-y-3 rounded-lg border bg-card p-3.5 shadow-xs sm:p-4">
            <div className="flex flex-wrap items-center gap-2.5">
                {/* Search Input */}
                <div className="relative w-full sm:w-64 lg:w-72">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari No. NRB, PO, LPB, supplier…"
                        className="h-9 pl-9 pr-8 text-sm"
                    />
                    {search && !isLoading && (
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                            title="Hapus pencarian"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    )}
                    {isLoading && (
                        <Loader2 className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
                    )}
                </div>

                {/* Filter Supplier (Async) */}
                <SelectSupplierAsync
                    value={supplierId !== 'all' ? Number(supplierId) : null}
                    onChange={(val) => {
                        const next = val ? String(val) : 'all'
                        setSupplierId(next)
                        applyFilters({ supplierIdVal: next })
                    }}
                    placeholder="Semua Supplier"
                    defaultOptions={supplierOptions.length > 0 ? supplierOptions : true}
                    onlyActive={false}
                    isClearable
                    disabled={isLoading}
                    className="w-full sm:w-[205px]"
                />

                {/* Filter Status */}
                <Select
                    items={statusItems}
                    value={status}
                    onValueChange={(val) => {
                        if (!val) return
                        setStatus(val)
                        applyFilters({ statusVal: val })
                    }}
                    disabled={isLoading}
                >
                    <SelectTrigger className="w-full sm:w-auto sm:min-w-[145px] h-9">
                        <SelectValue placeholder="Semua Status">
                            {(val) => statusItems.find((item) => item.value === val)?.label}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {statusItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Filter Penyelesaian */}
                <Select
                    items={settlementItems}
                    value={settlementType}
                    onValueChange={(val) => {
                        if (!val) return
                        setSettlementType(val)
                        applyFilters({ settlementVal: val })
                    }}
                    disabled={isLoading}
                >
                    <SelectTrigger className="w-full sm:w-auto sm:min-w-[175px] h-9">
                        <SelectValue placeholder="Semua Penyelesaian">
                            {(val) => settlementItems.find((item) => item.value === val)?.label}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {settlementItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Filter Alasan */}
                <Select
                    items={reasonItems}
                    value={reason}
                    onValueChange={(val) => {
                        if (!val) return
                        setReason(val)
                        applyFilters({ reasonVal: val })
                    }}
                    disabled={isLoading}
                >
                    <SelectTrigger className="w-full sm:w-auto sm:min-w-[165px] h-9">
                        <SelectValue placeholder="Semua Alasan">
                            {(val) => reasonItems.find((item) => item.value === val)?.label}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {reasonItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Tanggal Dari */}
                <div className="flex items-center gap-1.5">
                    <Label htmlFor="nrb-date-from" className="text-xs text-muted-foreground whitespace-nowrap">
                        Dari:
                    </Label>
                    <Input
                        id="nrb-date-from"
                        type="date"
                        value={dateFrom}
                        disabled={isLoading}
                        onChange={(e) => {
                            const val = e.target.value
                            setDateFrom(val)
                            applyFilters({ dateFromVal: val })
                        }}
                        className="h-9 w-[135px] text-xs"
                    />
                </div>

                {/* Tanggal Sampai */}
                <div className="flex items-center gap-1.5">
                    <Label htmlFor="nrb-date-to" className="text-xs text-muted-foreground whitespace-nowrap">
                        Sampai:
                    </Label>
                    <Input
                        id="nrb-date-to"
                        type="date"
                        value={dateTo}
                        disabled={isLoading}
                        onChange={(e) => {
                            const val = e.target.value
                            setDateTo(val)
                            applyFilters({ dateToVal: val })
                        }}
                        className="h-9 w-[135px] text-xs"
                    />
                </div>

                {/* Urutan */}
                <Select
                    items={SORT_OPTIONS}
                    value={currentSortKey}
                    onValueChange={handleSortChange}
                    disabled={isLoading}
                >
                    <SelectTrigger className="w-full sm:w-auto sm:min-w-[175px] h-9">
                        <SelectValue placeholder="Urutan: Default">
                            {(val) => SORT_OPTIONS.find((item) => item.value === val)?.label}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {SORT_OPTIONS.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Active Table Sort Chip */}
                {isTableSorted && filters.table_sort && (
                    <div className="flex h-9 items-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 px-2.5 text-xs text-primary">
                        <span className="whitespace-nowrap">
                            Tabel: {TABLE_SORT_LABELS[filters.table_sort] ?? filters.table_sort}{' '}
                            {filters.table_direction === 'desc' ? '↓' : '↑'}
                        </span>
                        <button
                            type="button"
                            onClick={handleClearTableSort}
                            className="hover:text-primary/80 cursor-pointer"
                            title="Hapus urutan tabel"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    </div>
                )}

                {/* Reset Filter */}
                {activeFilterCount > 0 && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleReset}
                        disabled={isLoading}
                        className="h-9 px-3 text-xs gap-1.5 text-muted-foreground hover:text-foreground border-dashed"
                    >
                        <X className="h-3.5 w-3.5" />
                        Reset Filter
                        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                            {activeFilterCount}
                        </span>
                    </Button>
                )}
            </div>
        </div>
    )
}
