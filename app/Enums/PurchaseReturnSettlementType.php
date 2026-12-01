<?php

namespace App\Enums;

enum PurchaseReturnSettlementType: string
{
    case ReducePayable = 'reduce_payable';
    case CashRefund = 'cash_refund';
    case SupplierCredit = 'supplier_credit';

    public function label(): string
    {
        return match ($this) {
            self::ReducePayable => 'Potong Hutang Supplier',
            self::CashRefund => 'Pengembalian Dana ke Akun Keuangan',
            self::SupplierCredit => 'Kredit / Potongan PO Berikutnya',
        };
    }

    public function shortLabel(): string
    {
        return match ($this) {
            self::ReducePayable => 'Potong Hutang',
            self::CashRefund => 'Refund Dana',
            self::SupplierCredit => 'Kredit Supplier',
        };
    }

    /**
     * @return array<int, array{value: string, label: string, short_label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $case): array => [
                'value' => $case->value,
                'label' => $case->label(),
                'short_label' => $case->shortLabel(),
            ],
            self::cases()
        );
    }
}
