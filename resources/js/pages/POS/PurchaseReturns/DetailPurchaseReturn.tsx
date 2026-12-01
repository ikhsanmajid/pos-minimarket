import React, { useEffect, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Label } from '@/components/ui/label'
import type { PageProps } from '@/types'
import { useAuth } from '@/hooks/use-auth'
import { toast } from 'react-toastify'
import {
    ArrowLeft,
    Ban,
    Building2,
    CheckCircle2,
    FileDown,
    FileText,
    History,
    Loader2,
    PackageMinus,
    Receipt,
    ShieldCheck,
    Wallet,
} from 'lucide-react'
import PurchaseReturnController from '@/actions/App/Http/Controllers/Procurement/PurchaseReturnController'
import PurchaseOrderController from '@/actions/App/Http/Controllers/Procurement/PurchaseOrderController'
import SupplierController from '@/actions/App/Http/Controllers/Procurement/SupplierController'
import {
    formatRupiah,
    nrbReasonBadgeConfig,
    nrbSettlementBadgeConfig,
    nrbStatusBadgeConfig,
} from './component/purchaseReturnUtils'

interface PurchaseReturnItemDetail {
    id: number
    product_id: number
    product_name: string
    barcode: string
    base_unit: string
    unit_name_snapshot: string
    conversion_factor: number
    qty: number
    base_qty: number
    unit_cost_snapshot: number
    subtotal: number
    item_notes: string | null
}

interface PurchaseReturnDetailData {
    id: number
    return_number: string
    status: string
    status_label: string
    settlement_type: string
    settlement_type_label: string
    settlement_type_short: string
    reason: string
    reason_label: string
    notes: string | null
    total_return_amount: number
    payable_deducted_amount: number
    refunded_amount: number
    credit_issued_amount: number
    created_at: string
    completed_at: string | null
    creator_name: string
    approver_name: string | null
    purchase_order: {
        id: number
        po_number: string
        payment_status: string
        payment_status_label: string
    } | null
    receipt: {
        id: number
        receipt_number: string
        received_date: string
        supplier_delivery_note: string | null
    } | null
    supplier: {
        id: number
        code: string | null
        name: string
        phone: string | null
        credit_balance: number
    } | null
    financial_account: {
        id: number
        code: string
        name: string
    } | null
    account_payable: {
        payable_number: string
        total_amount: number
        paid_amount: number
        remaining_amount: number
        status: string
        status_label: string
    } | null
    items: PurchaseReturnItemDetail[]
}

interface ActivityItem {
    id: number
    description: string
    event: string | null
    causer_name: string
    causer_role: string | null
    created_at: string | null
    created_at_human: string | null
}

type DetailPurchaseReturnPageProps = PageProps<{
    purchaseReturn: PurchaseReturnDetailData
    permissions: {
        canApprove: boolean
        canCancel: boolean
        canPrintPdf: boolean
    }
    activities?: {
        data: ActivityItem[]
        total: number
    }
}>

export default function DetailPurchaseReturn() {
    const { purchaseReturn, permissions, activities } = usePage<DetailPurchaseReturnPageProps>().props
    const { flash } = useAuth()

    const [activeTab, setActiveTab] = useState('detail')
    const [approveOpen, setApproveOpen] = useState(false)
    const [cancelOpen, setCancelOpen] = useState(false)
    const [cancelReason, setCancelReason] = useState('')
    const [processing, setProcessing] = useState(false)
    const [loadingActivities, setLoadingActivities] = useState(false)

    useEffect(() => {
        if (flash?.success) toast.success(flash.success)
        if (flash?.error) toast.error(flash.error)
    }, [flash?.success, flash?.error])

    const handleTabChange = (val: string) => {
        setActiveTab(val)
        if (val === 'history' && !activities) {
            setLoadingActivities(true)
            router.reload({
                only: ['activities'],
                onFinish: () => setLoadingActivities(false),
            })
        }
    }

    const handleApprove = () => {
        setProcessing(true)
        router.post(
            PurchaseReturnController.approve.url(purchaseReturn.id),
            {},
            {
                preserveScroll: true,
                onFinish: () => {
                    setProcessing(false)
                    setApproveOpen(false)
                },
            }
        )
    }

    const handleCancel = () => {
        setProcessing(true)
        router.post(
            PurchaseReturnController.cancel.url(purchaseReturn.id),
            { reason: cancelReason || undefined },
            {
                preserveScroll: true,
                onFinish: () => {
                    setProcessing(false)
                    setCancelOpen(false)
                    setCancelReason('')
                },
            }
        )
    }

    const statusCfg = nrbStatusBadgeConfig[purchaseReturn.status] ?? {
        label: purchaseReturn.status_label,
        className: '',
    }
    const settlementCfg = nrbSettlementBadgeConfig[purchaseReturn.settlement_type] ?? {
        label: purchaseReturn.settlement_type_short,
        className: '',
    }
    const reasonCfg = nrbReasonBadgeConfig[purchaseReturn.reason] ?? {
        label: purchaseReturn.reason_label,
        className: '',
    }

    const totalBaseQty = purchaseReturn.items.reduce((sum, it) => sum + it.base_qty, 0)

    return (
        <div className="w-full min-w-0 space-y-6">
            {/* Top Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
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
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <h1 className="text-xl font-bold font-mono tracking-tight text-foreground truncate">
                            {purchaseReturn.return_number}
                        </h1>
                        <Badge variant="outline" className={`text-xs ${statusCfg.className}`}>
                            {statusCfg.label}
                        </Badge>
                        <Badge variant="outline" className={`text-xs ${settlementCfg.className}`}>
                            {settlementCfg.label}
                        </Badge>
                        <Badge variant="outline" className={`text-xs ${reasonCfg.className}`}>
                            {reasonCfg.label}
                        </Badge>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                    {permissions.canApprove && purchaseReturn.status === 'draft' && (
                        <Button
                            size="sm"
                            onClick={() => setApproveOpen(true)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 text-xs"
                        >
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Setujui & Selesaikan
                        </Button>
                    )}

                    {permissions.canCancel && purchaseReturn.status === 'draft' && (
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setCancelOpen(true)}
                            className="gap-1.5 text-xs"
                        >
                            <Ban className="h-3.5 w-3.5" />
                            Batalkan Draft
                        </Button>
                    )}

                    {permissions.canPrintPdf && (
                        <Button
                            variant="outline"
                            size="sm"
                            render={
                                <a
                                    href={PurchaseReturnController.printPdf.url(purchaseReturn.id)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 text-xs"
                                >
                                    <FileDown className="h-3.5 w-3.5" />
                                    Cetak PDF NRB
                                </a>
                            }
                        />
                    )}
                </div>
            </div>

            {/* Summary Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="pt-4 pb-4 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Building2 className="h-3.5 w-3.5" />
                            Supplier & Referensi Dokumen
                        </div>
                        {purchaseReturn.supplier ? (
                            <Link
                                href={SupplierController.show.url(purchaseReturn.supplier.id)}
                                className="block font-semibold text-foreground hover:text-primary hover:underline"
                            >
                                {purchaseReturn.supplier.name}
                            </Link>
                        ) : (
                            <p className="font-semibold text-foreground">-</p>
                        )}
                        <div className="text-xs text-muted-foreground space-y-0.5 pt-1">
                            <div>
                                PO:{' '}
                                {purchaseReturn.purchase_order ? (
                                    <Link
                                        href={PurchaseOrderController.show.url(purchaseReturn.purchase_order.id)}
                                        className="font-mono font-semibold text-primary hover:underline"
                                    >
                                        {purchaseReturn.purchase_order.po_number}
                                    </Link>
                                ) : (
                                    '-'
                                )}
                            </div>
                            <div>
                                LPB:{' '}
                                <span className="font-mono text-foreground">
                                    {purchaseReturn.receipt?.receipt_number ?? '-'}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-4 pb-4 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <FileText className="h-3.5 w-3.5" />
                            Metadata Dokumen
                        </div>
                        <div className="text-xs space-y-1 pt-0.5">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Dibuat oleh:</span>
                                <span className="font-medium text-foreground">{purchaseReturn.creator_name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Tanggal dibuat:</span>
                                <span className="font-mono text-foreground">{purchaseReturn.created_at}</span>
                            </div>
                            {purchaseReturn.approver_name && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Disetujui oleh:</span>
                                    <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                        {purchaseReturn.approver_name}
                                    </span>
                                </div>
                            )}
                            {purchaseReturn.completed_at && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Diselesaikan:</span>
                                    <span className="font-mono text-foreground">{purchaseReturn.completed_at}</span>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-rose-200/70 dark:border-rose-900/60">
                    <CardContent className="pt-4 pb-4 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Wallet className="h-3.5 w-3.5" />
                            Total Nilai Retur
                        </div>
                        <p className="text-2xl font-bold font-mono text-rose-600 dark:text-rose-400">
                            {formatRupiah(purchaseReturn.total_return_amount)}
                        </p>
                        <div className="text-xs text-muted-foreground pt-1 space-y-0.5">
                            <div>
                                {purchaseReturn.items.length} item • {totalBaseQty} unit stok dasar
                            </div>
                            <div className="font-medium text-foreground">{purchaseReturn.settlement_type_label}</div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
                <TabsList>
                    <TabsTrigger value="detail" className="gap-1.5 text-xs">
                        <PackageMinus className="h-3.5 w-3.5" />
                        Rincian Item & Finansial
                    </TabsTrigger>
                    <TabsTrigger value="history" className="gap-1.5 text-xs">
                        <History className="h-3.5 w-3.5" />
                        Riwayat Perubahan
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="detail" className="space-y-4">
                    {/* Items Table */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Daftar Barang Diretur</CardTitle>
                            {purchaseReturn.notes && (
                                <CardDescription>Catatan: {purchaseReturn.notes}</CardDescription>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto rounded-lg border">
                                <table className="w-full table-fixed text-sm">
                                    <thead className="bg-muted/60 text-xs text-muted-foreground border-b">
                                        <tr>
                                            <th className="w-[48px] px-3 py-2.5 text-center font-medium">No</th>
                                            <th className="w-[34%] px-3 py-2.5 text-left font-medium">Produk</th>
                                            <th className="w-[14%] px-3 py-2.5 text-right font-medium">Qty Retur</th>
                                            <th className="w-[14%] px-3 py-2.5 text-right font-medium">Stok Dasar</th>
                                            <th className="w-[16%] px-3 py-2.5 text-right font-medium">Harga Satuan</th>
                                            <th className="w-[18%] px-3 py-2.5 text-right font-medium">Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {purchaseReturn.items.map((item, idx) => (
                                            <tr key={item.id}>
                                                <td className="px-3 py-2.5 text-center font-mono text-xs text-muted-foreground">
                                                    {idx + 1}
                                                </td>
                                                <td className="px-3 py-2.5">
                                                    <div className="font-medium text-foreground truncate">
                                                        {item.product_name}
                                                    </div>
                                                    <div className="text-[11px] text-muted-foreground font-mono">
                                                        {item.barcode}
                                                        {item.conversion_factor > 1
                                                            ? ` • 1 ${item.unit_name_snapshot} = ${item.conversion_factor} ${item.base_unit}`
                                                            : ''}
                                                    </div>
                                                    {item.item_notes && (
                                                        <div className="text-[11px] text-muted-foreground italic mt-0.5">
                                                            Catatan: {item.item_notes}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-3 py-2.5 text-right font-mono text-xs">
                                                    {item.qty} {item.unit_name_snapshot}
                                                </td>
                                                <td className="px-3 py-2.5 text-right font-mono text-xs font-semibold text-rose-600 dark:text-rose-400">
                                                    -{item.base_qty} {item.base_unit}
                                                </td>
                                                <td className="px-3 py-2.5 text-right font-mono text-xs">
                                                    {formatRupiah(item.unit_cost_snapshot)}
                                                </td>
                                                <td className="px-3 py-2.5 text-right font-mono text-xs font-bold">
                                                    {formatRupiah(item.subtotal)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="bg-muted/40 border-t font-semibold">
                                        <tr>
                                            <td colSpan={5} className="px-3 py-2.5 text-right text-xs">
                                                Total Nilai Retur
                                            </td>
                                            <td className="px-3 py-2.5 text-right font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
                                                {formatRupiah(purchaseReturn.total_return_amount)}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Financial Settlement Breakdown */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Receipt className="h-4 w-4 text-primary" />
                                Rincian Penyelesaian Finansial
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="rounded-lg border p-3 space-y-1">
                                <span className="text-xs text-muted-foreground block">Potong Hutang (AP)</span>
                                <span className="font-mono text-base font-bold text-blue-600 dark:text-blue-400">
                                    {formatRupiah(purchaseReturn.payable_deducted_amount)}
                                </span>
                                {purchaseReturn.account_payable && (
                                    <p className="text-[11px] text-muted-foreground">
                                        {purchaseReturn.account_payable.payable_number} • Sisa AP:{' '}
                                        {formatRupiah(purchaseReturn.account_payable.remaining_amount)} (
                                        {purchaseReturn.account_payable.status_label})
                                    </p>
                                )}
                            </div>
                            <div className="rounded-lg border p-3 space-y-1">
                                <span className="text-xs text-muted-foreground block">Refund ke Kas / Bank</span>
                                <span className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">
                                    {formatRupiah(purchaseReturn.refunded_amount)}
                                </span>
                                {purchaseReturn.financial_account && (
                                    <p className="text-[11px] text-muted-foreground">
                                        Akun: {purchaseReturn.financial_account.name} (
                                        {purchaseReturn.financial_account.code})
                                    </p>
                                )}
                            </div>
                            <div className="rounded-lg border p-3 space-y-1">
                                <span className="text-xs text-muted-foreground block">Kredit Supplier Ditambahkan</span>
                                <span className="font-mono text-base font-bold text-violet-600 dark:text-violet-400">
                                    {formatRupiah(purchaseReturn.credit_issued_amount)}
                                </span>
                                {purchaseReturn.supplier && (
                                    <p className="text-[11px] text-muted-foreground">
                                        Total Saldo Kredit Supplier:{' '}
                                        {formatRupiah(purchaseReturn.supplier.credit_balance)}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="history">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Riwayat Aktivitas NRB</CardTitle>
                            <CardDescription>
                                Audit trail pembuatan, persetujuan, finalisasi stok/finansial, dan pembatalan dokumen.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {loadingActivities ? (
                                <div className="flex items-center justify-center py-8 text-sm text-muted-foreground gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Memuat riwayat...
                                </div>
                            ) : !activities || activities.data.length === 0 ? (
                                <p className="py-8 text-center text-sm text-muted-foreground">
                                    Belum ada catatan aktivitas untuk dokumen ini.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {activities.data.map((act) => (
                                        <div
                                            key={act.id}
                                            className="flex items-start justify-between gap-4 rounded-lg border p-3 text-sm"
                                        >
                                            <div className="space-y-0.5">
                                                <p className="font-medium text-foreground">{act.description}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    Oleh: <span className="font-medium">{act.causer_name}</span>
                                                    {act.causer_role ? ` (${act.causer_role})` : ''}
                                                </p>
                                            </div>
                                            <div className="text-right text-xs text-muted-foreground shrink-0">
                                                <div className="font-mono">{act.created_at ?? '-'}</div>
                                                {act.created_at_human && <div>{act.created_at_human}</div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Approve Dialog */}
            <AlertDialog open={approveOpen} onOpenChange={setApproveOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                            Setujui & Selesaikan NRB?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Tindakan ini akan mengurangi stok barang terkait sejumlah{' '}
                            <strong>{totalBaseQty} unit dasar</strong> dan memproses penyelesaian finansial senilai{' '}
                            <strong>{formatRupiah(purchaseReturn.total_return_amount)}</strong> (
                            {purchaseReturn.settlement_type_short}). Proses ini bersifat permanen.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={processing}>Batal</AlertDialogCancel>
                        <AlertDialogAction
                            disabled={processing}
                            onClick={handleApprove}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white"
                        >
                            {processing ? 'Memproses...' : 'Ya, Setujui & Selesaikan'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Cancel Dialog */}
            <AlertDialog open={cancelOpen} onOpenChange={setCancelOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Batalkan Draft NRB?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Draft NRB <strong>{purchaseReturn.return_number}</strong> akan dibatalkan dan tidak
                            memengaruhi stok maupun keuangan.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="space-y-1.5 py-2">
                        <Label htmlFor="cancel-reason" className="text-xs">
                            Alasan Pembatalan (Opsional)
                        </Label>
                        <textarea
                            id="cancel-reason"
                            rows={2}
                            value={cancelReason}
                            onChange={(e) => setCancelReason(e.target.value)}
                            placeholder="Contoh: Salah pilih item / batal retur..."
                            className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={processing}>Tutup</AlertDialogCancel>
                        <AlertDialogAction
                            disabled={processing}
                            onClick={handleCancel}
                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                        >
                            {processing ? 'Membatalkan...' : 'Ya, Batalkan Draft'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

DetailPurchaseReturn.layout = (page: React.ReactNode) => (
    <AuthenticatedLayout>{page}</AuthenticatedLayout>
)
