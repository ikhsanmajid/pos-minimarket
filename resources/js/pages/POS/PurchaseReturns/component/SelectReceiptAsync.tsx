import React, { useId } from 'react'
import AsyncSelect from 'react-select/async'
import { useDebouncedCallback } from 'use-debounce'
import { cn } from '@/lib/utils'
import PurchaseReturnController from '@/actions/App/Http/Controllers/Procurement/PurchaseReturnController'
import type { ActionMeta, SingleValue } from 'react-select'

export interface ReceiptItemOption {
    id: number
    product_id: number
    product_name: string
    barcode: string
    base_unit: string
    current_stock: number
    unit_name: string
    conversion_factor: number
    qty_received: number
    base_qty_received: number
    already_returned_qty: number
    returnable_qty: number
    unit_cost: number
    base_unit_cost: number
    batch_number: string | null
    expired_date: string | null
}

export interface ReceiptPayableInfo {
    id: number
    payable_number: string
    total_amount: number
    paid_amount: number
    remaining_amount: number
    status: string
    status_label: string
}

export interface ReceiptOption {
    value: number
    label: string
    id: number
    receipt_number: string
    received_date: string
    supplier_delivery_note: string | null
    purchase_order_id: number
    po_number: string
    supplier_id: number | null
    supplier_name: string
    supplier_credit_balance: number
    payable: ReceiptPayableInfo | null
    has_returnable_items: boolean
    items: ReceiptItemOption[]
}

export interface SelectReceiptAsyncProps {
    value: ReceiptOption | null
    defaultOptions?: ReceiptOption[] | boolean
    purchaseOrderId?: number | null
    onChange: (option: ReceiptOption | null) => void
    placeholder?: string
    isClearable?: boolean
    disabled?: boolean
    error?: string
    className?: string
    controlClassName?: string
    id?: string
    name?: string
    required?: boolean
}

async function fetchReceiptsApi(
    search: string,
    purchaseOrderId?: number | null
): Promise<ReceiptOption[]> {
    try {
        const url = PurchaseReturnController.searchReceipts.url({
            query: {
                ...(search.trim() ? { search: search.trim() } : {}),
                ...(purchaseOrderId ? { purchase_order_id: purchaseOrderId } : {}),
            },
        })

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
            },
            credentials: 'same-origin',
        })

        if (!response.ok) {
            return []
        }

        const data: unknown = await response.json()
        return Array.isArray(data) ? (data as ReceiptOption[]) : []
    } catch {
        return []
    }
}

export default function SelectReceiptAsync({
    value,
    defaultOptions = true,
    purchaseOrderId = null,
    onChange,
    placeholder = 'Cari No. LPB, No. PO, Surat Jalan, atau Supplier…',
    isClearable = true,
    disabled = false,
    error,
    className,
    controlClassName,
    id,
    name,
    required = false,
}: SelectReceiptAsyncProps) {
    const generatedId = useId()
    const selectId = id || generatedId

    const debouncedSearch = useDebouncedCallback(
        (query: string, callback: (options: ReceiptOption[]) => void) => {
            fetchReceiptsApi(query, purchaseOrderId).then((options) => callback(options))
        },
        300
    )

    const handleLoadOptions = (
        inputValue: string,
        callback: (options: ReceiptOption[]) => void
    ) => {
        if (!inputValue.trim()) {
            fetchReceiptsApi('', purchaseOrderId).then((options) => callback(options))
            return
        }

        debouncedSearch(inputValue, callback)
    }

    const handleChange = (
        selected: SingleValue<ReceiptOption>,
        _actionMeta: ActionMeta<ReceiptOption>
    ) => {
        onChange(selected ?? null)
    }

    return (
        <div className={cn('w-full', className)}>
            <AsyncSelect<ReceiptOption, false>
                instanceId={selectId}
                inputId={selectId}
                name={name}
                cacheOptions
                defaultOptions={defaultOptions}
                loadOptions={handleLoadOptions}
                value={value}
                onChange={handleChange}
                isDisabled={disabled}
                isClearable={isClearable}
                placeholder={placeholder}
                menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                styles={{
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                formatOptionLabel={(option, { context }) => {
                    if (context === 'value') {
                        return (
                            <span className="truncate font-mono text-xs">
                                {option.receipt_number} — {option.po_number} ({option.supplier_name})
                            </span>
                        )
                    }

                    return (
                        <div className="flex flex-col gap-0.5 py-0.5 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-semibold truncate">
                                    {option.receipt_number} • {option.po_number}
                                </span>
                                <span
                                    className={cn(
                                        'text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0',
                                        option.has_returnable_items
                                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                            : 'bg-muted text-muted-foreground'
                                    )}
                                >
                                    {option.has_returnable_items ? 'Tersedia Retur' : 'Sudah Diretur Penuh'}
                                </span>
                            </div>
                            <div className="text-[11px] opacity-80 truncate">
                                {option.supplier_name} • Tgl Terima: {option.received_date}
                                {option.supplier_delivery_note ? ` • SJ: ${option.supplier_delivery_note}` : ''}
                            </div>
                        </div>
                    )
                }}
                noOptionsMessage={({ inputValue }) =>
                    inputValue
                        ? `Tidak ada LPB/PO untuk "${inputValue}"`
                        : 'Tidak ada dokumen LPB/PO tersedia'
                }
                loadingMessage={() => 'Mencari dokumen LPB / PO…'}
                unstyled
                classNames={{
                    control: ({ isFocused, isDisabled }) =>
                        cn(
                            'flex h-9 min-h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors overflow-hidden',
                            isFocused && 'border-primary ring-2 ring-primary/20 outline-none',
                            isDisabled && 'cursor-not-allowed opacity-50 bg-muted/30',
                            error && 'border-destructive focus-visible:ring-destructive/30',
                            controlClassName
                        ),
                    valueContainer: () => 'flex flex-nowrap items-center gap-1 p-0 flex-1 min-w-0 overflow-hidden',
                    input: () => 'text-foreground text-sm m-0 p-0 min-w-0',
                    placeholder: () => 'text-muted-foreground text-sm truncate',
                    singleValue: () => 'text-foreground text-sm font-normal truncate min-w-0 max-w-full',
                    menu: () =>
                        'mt-1.5 overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md z-50 animate-in fade-in-0 zoom-in-95',
                    menuList: () => 'p-1 max-h-72 overflow-y-auto text-sm',
                    option: ({ isFocused, isSelected }) =>
                        cn(
                            'relative flex cursor-pointer select-none items-center rounded-sm px-2.5 py-1.5 text-sm outline-none transition-colors',
                            isSelected && 'bg-primary text-primary-foreground font-medium',
                            !isSelected && isFocused && 'bg-accent text-accent-foreground',
                            !isSelected && !isFocused && 'text-foreground'
                        ),
                    noOptionsMessage: () => 'text-muted-foreground text-sm py-3 text-center',
                    loadingMessage: () => 'text-muted-foreground text-sm py-3 text-center',
                    indicatorsContainer: () => 'flex items-center gap-1 text-muted-foreground shrink-0',
                    dropdownIndicator: ({ isFocused }) =>
                        cn(
                            'p-0.5 cursor-pointer hover:text-foreground transition-colors',
                            isFocused && 'text-foreground'
                        ),
                    clearIndicator: () =>
                        'p-0.5 cursor-pointer hover:text-destructive transition-colors',
                    loadingIndicator: () => 'text-primary p-0.5 animate-spin',
                }}
            />

            {required && (
                <input
                    tabIndex={-1}
                    autoComplete="off"
                    style={{
                        opacity: 0,
                        width: 0,
                        height: 0,
                        position: 'absolute',
                        pointerEvents: 'none',
                    }}
                    value={value ? value.value : ''}
                    onChange={() => {}}
                    required={required}
                />
            )}

            {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
        </div>
    )
}

export { SelectReceiptAsync }
