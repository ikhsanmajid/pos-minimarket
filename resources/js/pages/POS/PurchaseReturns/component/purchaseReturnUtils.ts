export const formatRupiah = (amount: number | string): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(Number(amount) || 0)
}

export const nrbStatusBadgeConfig: Record<string, { label: string; className: string }> = {
    draft: {
        label: 'Draft',
        className:
            'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
    },
    completed: {
        label: 'Selesai',
        className:
            'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
    cancelled: {
        label: 'Dibatalkan',
        className:
            'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
    },
}

export const nrbSettlementBadgeConfig: Record<string, { label: string; className: string }> = {
    reduce_payable: {
        label: 'Potong Hutang',
        className:
            'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
    },
    cash_refund: {
        label: 'Refund Kas/Bank',
        className:
            'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
    supplier_credit: {
        label: 'Kredit Supplier',
        className:
            'border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
    },
}

export const nrbReasonBadgeConfig: Record<string, { label: string; className: string }> = {
    damaged_on_arrival: {
        label: 'Rusak Saat Tiba',
        className:
            'border-rose-200 bg-rose-50/70 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300',
    },
    wrong_item: {
        label: 'Salah Kirim Barang',
        className:
            'border-amber-200 bg-amber-50/70 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300',
    },
    near_expiry: {
        label: 'Mendekati Kedaluwarsa',
        className:
            'border-orange-200 bg-orange-50/70 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300',
    },
    over_delivery: {
        label: 'Kelebihan Kirim',
        className:
            'border-sky-200 bg-sky-50/70 text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300',
    },
    quality_issue: {
        label: 'Kualitas Tidak Sesuai',
        className:
            'border-purple-200 bg-purple-50/70 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-300',
    },
    other: {
        label: 'Lainnya',
        className:
            'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
    },
}
