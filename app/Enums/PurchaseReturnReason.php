<?php

namespace App\Enums;

enum PurchaseReturnReason: string
{
    case DamagedOnArrival = 'damaged_on_arrival';
    case WrongItem = 'wrong_item';
    case NearExpiry = 'near_expiry';
    case OverDelivery = 'over_delivery';
    case QualityIssue = 'quality_issue';
    case Other = 'other';

    public function label(): string
    {
        return match ($this) {
            self::DamagedOnArrival => 'Rusak Saat Diterima',
            self::WrongItem => 'Barang Tidak Sesuai Pesanan',
            self::NearExpiry => 'Mendekati Kedaluwarsa',
            self::OverDelivery => 'Kelebihan Pengiriman',
            self::QualityIssue => 'Masalah Kualitas Produk',
            self::Other => 'Alasan Lainnya',
        };
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $case): array => [
                'value' => $case->value,
                'label' => $case->label(),
            ],
            self::cases()
        );
    }
}
