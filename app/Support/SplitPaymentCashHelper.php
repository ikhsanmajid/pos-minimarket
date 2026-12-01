<?php

namespace App\Support;

use App\Enums\PaymentMethod;

class SplitPaymentCashHelper
{
    /**
     * Menghitung nominal bersih untuk satu baris pembayaran dengan memotong sisa kembalian
     * hanya pada pembayaran tunai (Cash).
     *
     * @return array{net_amount: float, remaining_change: float}
     */
    public static function deductCashChange(
        PaymentMethod $method,
        float $paymentAmount,
        float $remainingChange,
    ): array {
        $netAmount = round(max(0.0, $paymentAmount), 2);
        $changeLeft = round(max(0.0, $remainingChange), 2);

        if ($method === PaymentMethod::Cash && $changeLeft > 0.0) {
            $deduct = min($netAmount, $changeLeft);
            $netAmount = round($netAmount - $deduct, 2);
            $changeLeft = round($changeLeft - $deduct, 2);
        }

        return [
            'net_amount' => $netAmount,
            'remaining_change' => $changeLeft,
        ];
    }
}
