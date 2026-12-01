import React, { useEffect, useMemo, useState } from 'react'
import { Link, useForm, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import type { PageProps } from '@/types'
import { useAuth } from '@/hooks/use-auth'
import { toast } from 'react-toastify'
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle2,
    FileText,
    Info,
    Loader2,
    PackageMinus,
    Receipt,
    Save,
    Wallet,
} from 'lucide-react'
import PurchaseReturnController from '@/actions/App/Http/Controllers/Procurement/PurchaseReturnController'
import { formatRupiah } from './component/purchaseReturnUtils'
import SelectReceiptAsync, { type ReceiptOption } from './component/SelectReceiptAsync'

interface FinancialAccountOption {
    id: number
    code: string
    name: string
    type: string
    type_label: string
    current_balance: number
    is_default: boolean
}

interface SelectOption {
    value: string
    label: string
}

interface ReturnItemFormRow {
    purchase_order_receipt_item_id: number
    qty: number
    item_notes: string
}

type CreatePurchaseReturnPageProps = PageProps<{
    receipts: ReceiptOption[]
    preselectedReceiptId: number | null
    preselectedPoId: number | null
    financialAccounts: FinancialAccountOption[]
    reasonOptions: SelectOption[]
    settlementOptions: SelectOption[]
    canFinalizeDirectly: boolean
}>

export default function CreatePurchaseReturn() {
    const {
        receipts,
        preselectedReceiptId,
        preselectedPoId,
        financialAccounts,
        reasonOptions,
        settlementOptions,
        canFinalizeDirectly,
    } = usePage<CreatePurchaseReturnPageProps>().props

    const { flash } = useAuth()

    useEffect(() => {
        if (flash?.success) toast.success(flash.success)
        if (flash?.error) toast.error(flash.error)
    }, [flash?.success, flash?.error])

    const defaultReceipt = useMemo<ReceiptOption | null>(() => {
        if (preselectedReceiptId) {
            const byId = receipts.find((r) => r.id === preselectedReceiptId)
            if (byId) return byId
        }
        if (preselectedPoId) {
            const byPo = receipts.find((r) => r.purchase_order_id === preselectedPoId && r.has_returnable_items)
            if (byPo) return byPo
            const anyByPo = receipts.find((r) => r.purchase_order_id === preselectedPoId)
            if (anyByPo) return anyByPo
        }
        return null
    }, [receipts, preselectedReceiptId, preselectedPoId])

    const [selectedReceipt, setSelectedReceipt] = useState<ReceiptOption | null>(defaultReceipt)

    const defaultAccountId = useMemo(() => {
        const def = financialAccounts.find((a) => a.is_default) ?? financialAccounts[0]
        return def ? def.id : null
    }, [financialAccounts])

    const [itemInputs, setItemInputs] = useState<Record<number, { qty: string; item_notes: string }>>({})

    useEffect(() => {
        if (!selectedReceipt) {
            setItemInputs({})
            return
        }
        const initial: Record<number, { qty: string; item_notes: string }> = {}
        selectedReceipt.items.forEach((it) => {
            initial[it.id] = { qty: '', item_notes: '' }
        })
        setItemInputs(initial)
    }, [selectedReceipt?.id])

    const form = useForm<{
        purchase_order_receipt_id: number | ''
        settlement_type: string
        financial_account_id: number | null
        reason: string
        notes: string
        save_as_draft: boolean
        items: ReturnItemFormRow[]
    }>({
        purchase_order_receipt_id: defaultReceipt ? defaultReceipt.id : '',
        settlement_type:
            defaultReceipt?.payable && defaultReceipt.payable.remaining_amount > 0
                ? 'reduce_payable'
                : 'cash_refund',
        financial_account_id: defaultAccountId,
        reason: 'damaged_on_arrival',
        notes: '',
        save_as_draft: !canFinalizeDirectly,
        items: [],
    })

    useEffect(() => {
        if (selectedReceipt) {
            form.setData('purchase_order_receipt_id', selectedReceipt.id)
            if (
                form.data.settlement_type === 'reduce_payable' &&
                (!selectedReceipt.payable || selectedReceipt.payable.remaining_amount <= 0)
            ) {
                form.setData('settlement_type', 'cash_refund')
            }
        } else {
            form.setData('purchase_order_receipt_id', '')
        }
    }, [selectedReceipt?.id])

    const accountItems = useMemo<SelectOption[]>(
        () =>
            financialAccounts.map((acc) => ({
                value: String(acc.id),
                label: `${acc.name} (${formatRupiah(acc.current_balance)})`,
            })),
        [financialAccounts]
    )

    const computedRows = useMemo(() => {
        if (!selectedReceipt) return []
        return selectedReceipt.items.map((item) => {
            const rawQty = Number(itemInputs[item.id]?.qty ?? 0)
            const qty = Number.isFinite(rawQty) && rawQty > 0 ? Math.floor(rawQty) : 0
            const baseUnitCost =
                item.base_unit_cost > 0
                    ? item.base_unit_cost
                    : item.unit_cost / Math.max(1, item.conversion_factor)
            const baseQty = qty
            const subtotal = Math.round(qty * baseUnitCost * 100) / 100
            const exceedsReturnable = qty > item.returnable_qty
            const exceedsStock = baseQty > item.current_stock

            return {
                ...item,
                baseUnitCost,
                inputQty: qty,
                itemNotes: itemInputs[item.id]?.item_notes ?? '',
                baseQty,
                subtotal,
                exceedsReturnable,
                exceedsStock,
            }
        })
    }, [selectedReceipt, itemInputs])

    const activeItems = useMemo(() => computedRows.filter((r) => r.inputQty > 0), [computedRows])
    const totalReturnAmount = useMemo(
        () => activeItems.reduce((sum, r) => sum + r.subtotal, 0),
        [activeItems]
    )
    const totalBaseQty = useMemo(
        () => activeItems.reduce((sum, r) => sum + r.baseQty, 0),
        [activeItems]
    )

    const hasQtyError = computedRows.some((r) => r.exceedsReturnable || r.exceedsStock)
    const payableRemaining = selectedReceipt?.payable?.remaining_amount ?? 0
    const exceedsPayable =
        form.data.settlement_type === 'reduce_payable' &&
        totalReturnAmount > 0 &&
        (!selectedReceipt?.payable || totalReturnAmount > payableRemaining + 0.005)

    const selectedAccount = useMemo(
        () => financialAccounts.find((a) => a.id === form.data.financial_account_id) ?? null,
        [financialAccounts, form.data.financial_account_id]
    )

    const handleSubmit = (saveAsDraft: boolean) => {
        if (!selectedReceipt) {
            toast.error('Pilih dokumen Penerimaan Barang (LPB) / PO terlebih dahulu.')
            return
        }
        if (activeItems.length === 0) {
            toast.error('Masukkan minimal 1 item barang dengan jumlah retur > 0.')
            return
        }
        if (hasQtyError) {
            toast.error('Periksa kembali jumlah retur: ada item yang melebihi batas retur atau stok saat ini.')
            return
        }
        if (exceedsPayable) {
            toast.error('Nilai retur melebihi sisa hutang PO. Gunakan Refund Kas/Bank atau Kredit Supplier.')
            return
        }
        if (form.data.settlement_type === 'cash_refund' && !form.data.financial_account_id) {
            toast.error('Pilih Akun Keuangan tujuan pengembalian dana.')
            return
        }

        const payloadItems: ReturnItemFormRow[] = activeItems.map((row) => ({
            purchase_order_receipt_item_id: row.id,
            qty: row.inputQty,
            item_notes: row.itemNotes,
        }))

        form.transform((data) => ({
            ...data,
            purchase_order_receipt_id: selectedReceipt.id,
            financial_account_id:
                data.settlement_type === 'cash_refund' ? data.financial_account_id : null,
            save_as_draft: saveAsDraft,
            items: payloadItems,
        }))

        form.post(PurchaseReturnController.store.url(), {
            preserveScroll: true,
        })
    }

    return (
        <div className="w-full min-w-0 space-y-6">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <Button
                        variant="ghost"
                        size="sm"
                        render={<Link href={PurchaseReturnController.index.url()} />}
                        className="gap-1.5 text-muted-foreground hover:text-foreground -ml-2 shrink-0"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali
                    </Button>
                    <div className="h-4 w-px bg-border shrink-0" />
                    <div className="min-w-0">
                        <h1 className="text-xl font-bold tracking-tight text-foreground truncate">
                            Buat Nota Retur Barang (NRB)
                        </h1>
                        <p className="text-xs text-muted-foreground truncate">
                            Pilih LPB / Purchase Order, tentukan barang yang diretur, dan pilih mekanisme penyelesaian
                            finansial.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Columns: Receipt Selection & Items */}
                <div className="lg:col-span-2 space-y-6 min-w-0">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <FileText className="h-4 w-4 text-primary" />
                                1. Pilih Dokumen Penerimaan (LPB / PO)
                            </CardTitle>
                            <CardDescription>
                                Cari berdasarkan No. LPB, No. PO, Nomor Surat Jalan, atau nama supplier.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="receipt-async-select">Dokumen LPB / Purchase Order</Label>
                                <SelectReceiptAsync
                                    id="receipt-async-select"
                                    value={selectedReceipt}
                                    defaultOptions={receipts.length > 0 ? receipts : true}
                                    purchaseOrderId={preselectedPoId}
                                    onChange={(opt) => setSelectedReceipt(opt)}
                                    disabled={form.processing}
                                    error={form.errors.purchase_order_receipt_id}
                                    required
                                />
                            </div>

                            {selectedReceipt && (
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg border bg-muted/40 p-3 text-xs">
                                    <div className="min-w-0">
                                        <span className="text-muted-foreground block">Supplier</span>
                                        <span className="font-semibold text-foreground block truncate">
                                            {selectedReceipt.supplier_name}
                                        </span>
                                        {selectedReceipt.supplier_credit_balance > 0 && (
                                            <span className="block text-[11px] text-violet-600 dark:text-violet-400">
                                                Kredit saat ini:{' '}
                                                {formatRupiah(selectedReceipt.supplier_credit_balance)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-muted-foreground block">Ref. PO & Surat Jalan</span>
                                        <span className="font-mono font-semibold text-foreground block truncate">
                                            {selectedReceipt.po_number}
                                        </span>
                                        <span className="block text-[11px] text-muted-foreground truncate">
                                            SJ: {selectedReceipt.supplier_delivery_note || '-'}
                                        </span>
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-muted-foreground block">Status Hutang PO (AP)</span>
                                        {selectedReceipt.payable ? (
                                            <>
                                                <span className="font-mono font-semibold text-foreground block truncate">
                                                    Sisa: {formatRupiah(selectedReceipt.payable.remaining_amount)}
                                                </span>
                                                <span className="block text-[11px] text-muted-foreground truncate">
                                                    {selectedReceipt.payable.payable_number} (
                                                    {selectedReceipt.payable.status_label})
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-muted-foreground">Tidak ada catatan AP</span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Items Table */}
                    {selectedReceipt ? (
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <PackageMinus className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                                    2. Rincian Barang Diretur
                                </CardTitle>
                                <CardDescription>
                                    Isi jumlah retur dalam satuan terkecil (pcs / satuan dasar). Stok berkurang
                                    otomatis sesuai jumlah yang diretur.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {form.errors.items && (
                                    <div className="mb-3 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                                        {form.errors.items}
                                    </div>
                                )}

                                <div className="overflow-x-auto rounded-lg border">
                                    <table className="table-fixed w-full min-w-[680px] text-sm">
                                        <thead className="bg-muted/60 text-xs text-muted-foreground border-b">
                                            <tr>
                                                <th className="w-[38%] px-3 py-2.5 text-left font-medium">Produk</th>
                                                <th className="w-[16%] px-3 py-2.5 text-right font-medium">
                                                    Diterima / Sisa
                                                </th>
                                                <th className="w-[14%] px-3 py-2.5 text-right font-medium">
                                                    Stok Kini
                                                </th>
                                                <th className="w-[15%] px-3 py-2.5 text-center font-medium">
                                                    Qty Retur (Pcs)
                                                </th>
                                                <th className="w-[17%] px-3 py-2.5 text-right font-medium">
                                                    Subtotal
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {computedRows.map((row) => {
                                                const disabled = row.returnable_qty <= 0
                                                return (
                                                    <tr
                                                        key={row.id}
                                                        className={
                                                            row.inputQty > 0
                                                                ? 'bg-rose-50/40 dark:bg-rose-950/15'
                                                                : 'bg-card'
                                                        }
                                                    >
                                                        <td className="px-3 py-2.5 align-top overflow-hidden">
                                                            <div className="font-medium text-foreground truncate">
                                                                {row.product_name}
                                                            </div>
                                                            <div className="text-[11px] text-muted-foreground font-mono truncate">
                                                                {row.barcode} • {formatRupiah(row.baseUnitCost)} /{' '}
                                                                {row.base_unit}
                                                                {row.conversion_factor > 1
                                                                    ? ` (LPB: ${row.qty_received} ${row.unit_name} × ${row.conversion_factor})`
                                                                    : ''}
                                                            </div>
                                                            {row.inputQty > 0 && (
                                                                <div className="mt-1.5">
                                                                    <Input
                                                                        value={row.itemNotes}
                                                                        onChange={(e) =>
                                                                            setItemInputs((prev) => ({
                                                                                ...prev,
                                                                                [row.id]: {
                                                                                    qty: prev[row.id]?.qty ?? '',
                                                                                    item_notes: e.target.value,
                                                                                },
                                                                            }))
                                                                        }
                                                                        placeholder="Catatan kondisi item (opsional)..."
                                                                        className="h-7 text-xs"
                                                                    />
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td className="px-3 py-2.5 text-right align-top font-mono text-xs">
                                                            <div>
                                                                {row.base_qty_received} {row.base_unit}
                                                            </div>
                                                            <div className="text-[11px] text-muted-foreground">
                                                                Sisa:{' '}
                                                                <strong className="text-foreground">
                                                                    {row.returnable_qty} {row.base_unit}
                                                                </strong>
                                                            </div>
                                                        </td>
                                                        <td className="px-3 py-2.5 text-right align-top font-mono text-xs">
                                                            <span
                                                                className={
                                                                    row.exceedsStock
                                                                        ? 'font-bold text-destructive'
                                                                        : 'text-foreground'
                                                                }
                                                            >
                                                                {row.current_stock} {row.base_unit}
                                                            </span>
                                                        </td>
                                                        <td className="px-3 py-2.5 align-top">
                                                            <Input
                                                                type="number"
                                                                min={0}
                                                                max={row.returnable_qty}
                                                                disabled={disabled || form.processing}
                                                                value={itemInputs[row.id]?.qty ?? ''}
                                                                onChange={(e) =>
                                                                    setItemInputs((prev) => ({
                                                                        ...prev,
                                                                        [row.id]: {
                                                                            qty: e.target.value,
                                                                            item_notes:
                                                                                prev[row.id]?.item_notes ?? '',
                                                                        },
                                                                    }))
                                                                }
                                                                placeholder="0"
                                                                className={`h-8 text-center font-mono text-xs ${row.exceedsReturnable || row.exceedsStock
                                                                        ? 'border-destructive focus-visible:ring-destructive'
                                                                        : ''
                                                                    }`}
                                                            />
                                                            {row.inputQty > 0 && (
                                                                <div className="mt-1 text-center text-[10px] font-mono text-muted-foreground">
                                                                    -{row.baseQty} {row.base_unit}
                                                                </div>
                                                            )}
                                                            {row.exceedsReturnable && (
                                                                <p className="mt-1 text-[10px] text-destructive text-center">
                                                                    Maks {row.returnable_qty}
                                                                </p>
                                                            )}
                                                            {!row.exceedsReturnable && row.exceedsStock && (
                                                                <p className="mt-1 text-[10px] text-destructive text-center">
                                                                    Stok kurang
                                                                </p>
                                                            )}
                                                        </td>
                                                        <td className="px-3 py-2.5 text-right align-top font-mono text-xs font-semibold">
                                                            {formatRupiah(row.subtotal)}
                                                        </td>
                                                    </tr>
                                                )
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <Card className="border-dashed">
                            <CardContent className="py-12 text-center space-y-2">
                                <PackageMinus className="h-10 w-10 mx-auto text-muted-foreground/50" />
                                <p className="font-medium text-foreground">
                                    Pilih dokumen LPB / PO terlebih dahulu
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Daftar barang yang diterima beserta sisa kuantitas retur akan tampil otomatis di
                                    sini.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Right Column: Settlement, Reason, Live Impact Preview & Submit */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Receipt className="h-4 w-4 text-primary" />
                                3. Alasan & Penyelesaian Finansial
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="reason-select">Alasan Retur</Label>
                                <Select
                                    items={reasonOptions}
                                    value={form.data.reason}
                                    onValueChange={(val) => {
                                        if (!val) return
                                        form.setData('reason', val)
                                    }}
                                    disabled={form.processing}
                                >
                                    <SelectTrigger id="reason-select" className="w-full h-9">
                                        <SelectValue placeholder="Pilih alasan retur...">
                                            {(val) => reasonOptions.find((opt) => opt.value === val)?.label}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {reasonOptions.map((opt) => (
                                            <SelectItem key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {form.errors.reason && (
                                    <p className="text-xs text-destructive">{form.errors.reason}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="settlement-select">Mekanisme Penyelesaian</Label>
                                <Select
                                    items={settlementOptions}
                                    value={form.data.settlement_type}
                                    onValueChange={(val) => {
                                        if (!val) return
                                        form.setData('settlement_type', val)
                                    }}
                                    disabled={form.processing}
                                >
                                    <SelectTrigger id="settlement-select" className="w-full h-9">
                                        <SelectValue placeholder="Pilih mekanisme penyelesaian...">
                                            {(val) => settlementOptions.find((opt) => opt.value === val)?.label}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {settlementOptions.map((opt) => (
                                            <SelectItem key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {form.errors.settlement_type && (
                                    <p className="text-xs text-destructive">{form.errors.settlement_type}</p>
                                )}
                            </div>

                            {form.data.settlement_type === 'cash_refund' && (
                                <div className="space-y-1.5">
                                    <Label htmlFor="account-select">Akun Keuangan Penerima Refund</Label>
                                    <Select
                                        items={accountItems}
                                        value={
                                            form.data.financial_account_id
                                                ? String(form.data.financial_account_id)
                                                : ''
                                        }
                                        onValueChange={(val) =>
                                            form.setData('financial_account_id', val ? Number(val) : null)
                                        }
                                        disabled={form.processing}
                                    >
                                        <SelectTrigger id="account-select" className="w-full h-9">
                                            <SelectValue placeholder="Pilih Kas / Rekening Bank...">
                                                {(val) => accountItems.find((opt) => opt.value === val)?.label}
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {accountItems.map((opt) => (
                                                <SelectItem key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.financial_account_id && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.financial_account_id}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <Label htmlFor="return-notes">Catatan Umum (Opsional)</Label>
                                <textarea
                                    id="return-notes"
                                    rows={3}
                                    value={form.data.notes}
                                    disabled={form.processing}
                                    onChange={(e) => form.setData('notes', e.target.value)}
                                    placeholder="Nomor surat retur, nama kurir supplier, atau keterangan lainnya..."
                                    className="flex min-h-[72px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Live Impact Preview */}
                    <Card className="border-primary/20">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Wallet className="h-4 w-4 text-primary" />
                                Ringkasan & Dampak Finansial
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Item Diretur</span>
                                <span className="font-mono font-semibold">
                                    {activeItems.length} item ({totalBaseQty} unit dasar)
                                </span>
                            </div>
                            <div className="flex items-center justify-between border-t pt-2.5">
                                <span className="font-semibold text-foreground">Total Nilai Retur</span>
                                <span className="font-mono text-lg font-bold text-rose-600 dark:text-rose-400">
                                    {formatRupiah(totalReturnAmount)}
                                </span>
                            </div>

                            {form.data.settlement_type === 'reduce_payable' && (
                                <div
                                    className={`rounded-lg border p-3 text-xs space-y-1 ${exceedsPayable
                                            ? 'border-destructive/50 bg-destructive/10 text-destructive'
                                            : 'border-blue-200 bg-blue-50/70 text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200'
                                        }`}
                                >
                                    <div className="flex items-center gap-1.5 font-semibold">
                                        {exceedsPayable ? (
                                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                                        ) : (
                                            <Info className="h-3.5 w-3.5 shrink-0" />
                                        )}
                                        Dampak Hutang Supplier (AP)
                                    </div>
                                    {selectedReceipt?.payable ? (
                                        <>
                                            <div className="flex justify-between">
                                                <span>Sisa Hutang Saat Ini:</span>
                                                <span className="font-mono font-semibold">
                                                    {formatRupiah(payableRemaining)}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Estimasi Sisa Setelah Retur:</span>
                                                <span className="font-mono font-bold">
                                                    {formatRupiah(Math.max(0, payableRemaining - totalReturnAmount))}
                                                </span>
                                            </div>
                                            {exceedsPayable && (
                                                <p className="pt-1 font-medium">
                                                    Nilai retur melebihi sisa hutang. Pilih Refund Kas/Bank atau
                                                    Kredit Supplier.
                                                </p>
                                            )}
                                        </>
                                    ) : (
                                        <p>Pilih LPB yang memiliki sisa hutang AP, atau pilih metode lain.</p>
                                    )}
                                </div>
                            )}

                            {form.data.settlement_type === 'cash_refund' && selectedAccount && (
                                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/40 p-3 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                                    <div className="font-semibold">Dampak Akun Kas/Bank ({selectedAccount.name})</div>
                                    <div className="flex justify-between">
                                        <span>Saldo Saat Ini:</span>
                                        <span className="font-mono">
                                            {formatRupiah(selectedAccount.current_balance)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Estimasi Saldo Baru:</span>
                                        <span className="font-mono font-bold">
                                            {formatRupiah(selectedAccount.current_balance + totalReturnAmount)}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {form.data.settlement_type === 'supplier_credit' && selectedReceipt && (
                                <div className="rounded-lg border border-violet-200 bg-violet-50/70 dark:border-violet-900 dark:bg-violet-950/40 p-3 text-xs text-violet-900 dark:text-violet-200 space-y-1">
                                    <div className="font-semibold">Dampak Saldo Kredit Supplier</div>
                                    <div className="flex justify-between">
                                        <span>Saldo Kredit Saat Ini:</span>
                                        <span className="font-mono">
                                            {formatRupiah(selectedReceipt.supplier_credit_balance)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Estimasi Saldo Baru:</span>
                                        <span className="font-mono font-bold">
                                            {formatRupiah(
                                                selectedReceipt.supplier_credit_balance + totalReturnAmount
                                            )}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {!canFinalizeDirectly && (
                                <Badge
                                    variant="outline"
                                    className="w-full justify-center py-1.5 text-[11px] border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                                >
                                    Disimpan sebagai Draft (menunggu ACC Admin/Supervisor)
                                </Badge>
                            )}

                            <div className="pt-2 flex flex-col gap-2">
                                {canFinalizeDirectly ? (
                                    <>
                                        <Button
                                            type="button"
                                            disabled={
                                                form.processing ||
                                                !selectedReceipt ||
                                                activeItems.length === 0 ||
                                                hasQtyError ||
                                                exceedsPayable
                                            }
                                            onClick={() => handleSubmit(false)}
                                            className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
                                        >
                                            {form.processing ? (
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                                <CheckCircle2 className="h-4 w-4" />
                                            )}
                                            Simpan & Selesaikan NRB
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            disabled={
                                                form.processing ||
                                                !selectedReceipt ||
                                                activeItems.length === 0 ||
                                                hasQtyError ||
                                                exceedsPayable
                                            }
                                            onClick={() => handleSubmit(true)}
                                            className="w-full gap-2"
                                        >
                                            <Save className="h-4 w-4" />
                                            Simpan sebagai Draft
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        type="button"
                                        disabled={
                                            form.processing ||
                                            !selectedReceipt ||
                                            activeItems.length === 0 ||
                                            hasQtyError ||
                                            exceedsPayable
                                        }
                                        onClick={() => handleSubmit(true)}
                                        className="w-full gap-2"
                                    >
                                        {form.processing ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Save className="h-4 w-4" />
                                        )}
                                        Ajukan Draft NRB
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

CreatePurchaseReturn.layout = (page: React.ReactNode) => (
    <AuthenticatedLayout>{page}</AuthenticatedLayout>
)
