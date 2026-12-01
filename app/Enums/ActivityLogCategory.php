<?php

namespace App\Enums;

use App\Services\Audit\ActivitySubjectRegistry;

enum ActivityLogCategory: string
{
    case Auth = 'auth';
    case Product = 'product';
    case User = 'user';
    case Category = 'category';
    case Transaction = 'transaction';
    case CashierShift = 'cashier_shift';
    case CashRegister = 'cash_register';
    case Customer = 'customer';
    case Promotion = 'promotion';
    case Supplier = 'supplier';
    case PurchaseOrder = 'purchase_order';
    case Finance = 'finance';
    case StockAdjustment = 'stock_adjustment';
    case StockOpname = 'stock_opname';
    case StoreSetting = 'store_setting';
    case Report = 'report';
    case Default = 'default';

    /**
     * Label deskriptif untuk filter dan dropdown
     */
    public function label(): string
    {
        return match ($this) {
            self::Auth => 'Autentikasi (Login / Logout)',
            self::Product => 'Produk (Master Data)',
            self::User => 'Pengguna & Akun',
            self::Category => 'Kategori Produk',
            self::Transaction => 'Transaksi Penjualan',
            self::CashierShift => 'Sesi Shift Kasir',
            self::CashRegister => 'Kasir Fisik (Mesin Kasir)',
            self::Customer => 'Pelanggan / Member',
            self::Promotion => 'Promo & Harga Grosir',
            self::Supplier => 'Pemasok / Supplier',
            self::PurchaseOrder => 'Purchase Order (Pengadaan)',
            self::Finance => 'Keuangan & Hutang Dagang',
            self::StockAdjustment => 'Penyesuaian Stok (Adjustment)',
            self::StockOpname => 'Stock Opname (Audit Stok)',
            self::StoreSetting => 'Pengaturan Toko',
            self::Report => 'Laporan Bisnis & Ekspor',
            self::Default => 'Master Data (Lainnya)',
        };
    }

    /**
     * Label singkat untuk badge tabel dan modal
     */
    public function shortLabel(): string
    {
        return match ($this) {
            self::Auth => 'Autentikasi',
            self::Product => 'Produk',
            self::User => 'Pengguna',
            self::Category => 'Kategori',
            self::Transaction => 'Transaksi',
            self::CashierShift => 'Sesi Shift',
            self::CashRegister => 'Kasir Fisik',
            self::Customer => 'Pelanggan',
            self::Promotion => 'Promo & Grosir',
            self::Supplier => 'Supplier',
            self::PurchaseOrder => 'Purchase Order',
            self::Finance => 'Keuangan',
            self::StockAdjustment => 'Stock Adjustment',
            self::StockOpname => 'Stock Opname',
            self::StoreSetting => 'Pengaturan Toko',
            self::Report => 'Laporan',
            self::Default => 'Master Data',
        };
    }

    /**
     * Class model utama yang terkait dengan kategori ini (didelegasikan ke ActivitySubjectRegistry).
     *
     * @return class-string|null
     */
    public function modelClass(): ?string
    {
        return ActivitySubjectRegistry::primaryModelClass($this);
    }

    /**
     * Petakan subject_type (nama class model) ke kategori log.
     */
    public static function fromSubjectType(?string $subjectType): ?self
    {
        return ActivitySubjectRegistry::categoryForSubject($subjectType);
    }

    /**
     * Selesaikan label kategori dari log_name dan subject_type.
     */
    public static function resolveLabel(string $logName, ?string $subjectType = null): string
    {
        return ActivitySubjectRegistry::resolveCategoryLabel($logName, $subjectType);
    }
}
