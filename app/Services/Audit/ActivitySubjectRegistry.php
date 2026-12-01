<?php

namespace App\Services\Audit;

use App\Enums\ActivityLogCategory;
use App\Models\AccountPayable;
use App\Models\AppliedPromotion;
use App\Models\CashierShift;
use App\Models\CashRegister;
use App\Models\Category;
use App\Models\Customer;
use App\Models\CustomerPointLedger;
use App\Models\FinancialAccount;
use App\Models\FinancialCategory;
use App\Models\FinancialTransaction;
use App\Models\PayablePayment;
use App\Models\Product;
use App\Models\ProductMemberPrice;
use App\Models\ProductPriceTier;
use App\Models\Promotion;
use App\Models\PurchaseOrder;
use App\Models\PurchaseOrderReceipt;
use App\Models\PurchaseReturn;
use App\Models\SalesReturn;
use App\Models\ShiftCashMovement;
use App\Models\StockAdjustment;
use App\Models\StockOpname;
use App\Models\StoreSetting;
use App\Models\Supplier;
use App\Models\Transaction;
use App\Models\User;
use App\Models\Voucher;
use App\Models\VoucherRedemption;

class ActivitySubjectRegistry
{
    /**
     * Peta basename class model ke kategori log aktivitas.
     *
     * @var array<string, ActivityLogCategory>
     */
    private const array SUBJECT_CATEGORY_MAP = [
        'Product' => ActivityLogCategory::Product,
        'User' => ActivityLogCategory::User,
        'Category' => ActivityLogCategory::Category,
        'Transaction' => ActivityLogCategory::Transaction,
        'SalesReturn' => ActivityLogCategory::Transaction,
        'CashierShift' => ActivityLogCategory::CashierShift,
        'ShiftCashMovement' => ActivityLogCategory::CashierShift,
        'CashRegister' => ActivityLogCategory::CashRegister,
        'Customer' => ActivityLogCategory::Customer,
        'CustomerPointLedger' => ActivityLogCategory::Customer,
        'Promotion' => ActivityLogCategory::Promotion,
        'AppliedPromotion' => ActivityLogCategory::Promotion,
        'ProductPriceTier' => ActivityLogCategory::Promotion,
        'ProductMemberPrice' => ActivityLogCategory::Promotion,
        'Voucher' => ActivityLogCategory::Promotion,
        'VoucherRedemption' => ActivityLogCategory::Promotion,
        'Supplier' => ActivityLogCategory::Supplier,
        'PurchaseOrder' => ActivityLogCategory::PurchaseOrder,
        'PurchaseOrderReceipt' => ActivityLogCategory::PurchaseOrder,
        'PurchaseReturn' => ActivityLogCategory::PurchaseOrder,
        'FinancialAccount' => ActivityLogCategory::Finance,
        'FinancialCategory' => ActivityLogCategory::Finance,
        'FinancialTransaction' => ActivityLogCategory::Finance,
        'AccountPayable' => ActivityLogCategory::Finance,
        'PayablePayment' => ActivityLogCategory::Finance,
        'StockAdjustment' => ActivityLogCategory::StockAdjustment,
        'StockOpname' => ActivityLogCategory::StockOpname,
        'StoreSetting' => ActivityLogCategory::StoreSetting,
    ];

    /**
     * Peta basename class model ke label Bahasa Indonesia untuk UI Log Aktivitas.
     *
     * @var array<string, string>
     */
    private const array SUBJECT_LABEL_MAP = [
        'Product' => 'Produk',
        'User' => 'Pengguna & Akun',
        'Category' => 'Kategori Produk',
        'Supplier' => 'Supplier',
        'PurchaseOrder' => 'Purchase Order',
        'PurchaseOrderReceipt' => 'Penerimaan Barang (LPB)',
        'PurchaseReturn' => 'Retur Pembelian (NRB)',
        'FinancialAccount' => 'Akun Keuangan',
        'FinancialCategory' => 'Kategori Keuangan',
        'FinancialTransaction' => 'Transaksi Keuangan',
        'AccountPayable' => 'Hutang Dagang',
        'PayablePayment' => 'Pembayaran Hutang',
        'CashierShift' => 'Sesi Shift Kasir',
        'ShiftCashMovement' => 'Mutasi Kas Shift',
        'CashRegister' => 'Mesin Kasir',
        'Transaction' => 'Transaksi Penjualan',
        'SalesReturn' => 'Retur Penjualan',
        'Customer' => 'Pelanggan',
        'CustomerPointLedger' => 'Poin Pelanggan',
        'Promotion' => 'Promosi',
        'AppliedPromotion' => 'Klaim Promo Supplier',
        'ProductPriceTier' => 'Harga Grosir Produk',
        'ProductMemberPrice' => 'Harga Member Produk',
        'Voucher' => 'Voucher',
        'VoucherRedemption' => 'Penukaran Voucher',
        'StockAdjustment' => 'Penyesuaian Stok',
        'StockOpname' => 'Stock Opname',
        'StoreSetting' => 'Pengaturan Toko',
    ];

    /**
     * Mengembalikan class model utama untuk kategori log tertentu.
     *
     * @return class-string|null
     */
    public static function primaryModelClass(ActivityLogCategory $category): ?string
    {
        return match ($category) {
            ActivityLogCategory::Product => Product::class,
            ActivityLogCategory::User => User::class,
            ActivityLogCategory::Category => Category::class,
            ActivityLogCategory::Transaction => Transaction::class,
            ActivityLogCategory::CashierShift => CashierShift::class,
            ActivityLogCategory::CashRegister => CashRegister::class,
            ActivityLogCategory::Customer => Customer::class,
            ActivityLogCategory::Promotion => Promotion::class,
            ActivityLogCategory::Supplier => Supplier::class,
            ActivityLogCategory::PurchaseOrder => PurchaseOrder::class,
            ActivityLogCategory::Finance => FinancialAccount::class,
            ActivityLogCategory::StockAdjustment => StockAdjustment::class,
            ActivityLogCategory::StockOpname => StockOpname::class,
            ActivityLogCategory::StoreSetting => StoreSetting::class,
            default => null,
        };
    }

    /**
     * Memetakan subject_type (FQCN atau basename) ke ActivityLogCategory.
     */
    public static function categoryForSubject(?string $subjectType): ?ActivityLogCategory
    {
        if ($subjectType === null || trim($subjectType) === '') {
            return null;
        }

        $baseName = class_basename($subjectType);

        return self::SUBJECT_CATEGORY_MAP[$baseName] ?? null;
    }

    /**
     * Mengembalikan label modul Bahasa Indonesia dari subject_type.
     */
    public static function subjectLabel(?string $subjectType): string
    {
        if ($subjectType === null || trim($subjectType) === '') {
            return 'Data';
        }

        $baseName = class_basename($subjectType);

        return self::SUBJECT_LABEL_MAP[$baseName] ?? $baseName;
    }

    /**
     * Menyelesaikan label singkat kategori dari kombinasi log_name dan subject_type.
     */
    public static function resolveCategoryLabel(string $logName, ?string $subjectType = null): string
    {
        $category = ActivityLogCategory::tryFrom($logName);

        if ($category !== null && $category !== ActivityLogCategory::Default) {
            return $category->shortLabel();
        }

        $fromSubject = self::categoryForSubject($subjectType);
        if ($fromSubject !== null) {
            return $fromSubject->shortLabel();
        }

        return $category !== null ? $category->shortLabel() : ucfirst($logName);
    }

    /**
     * Daftar lengkap class model yang dipetakan (untuk keperluan audit/testing).
     *
     * @return array<int, class-string>
     */
    public static function registeredModelClasses(): array
    {
        return [
            Product::class,
            User::class,
            Category::class,
            Transaction::class,
            SalesReturn::class,
            CashierShift::class,
            ShiftCashMovement::class,
            CashRegister::class,
            Customer::class,
            CustomerPointLedger::class,
            Promotion::class,
            AppliedPromotion::class,
            ProductPriceTier::class,
            ProductMemberPrice::class,
            Voucher::class,
            VoucherRedemption::class,
            Supplier::class,
            PurchaseOrder::class,
            PurchaseOrderReceipt::class,
            PurchaseReturn::class,
            FinancialAccount::class,
            FinancialCategory::class,
            FinancialTransaction::class,
            AccountPayable::class,
            PayablePayment::class,
            StockAdjustment::class,
            StockOpname::class,
            StoreSetting::class,
        ];
    }
}
