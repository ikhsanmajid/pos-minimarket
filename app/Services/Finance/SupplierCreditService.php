<?php

namespace App\Services\Finance;

use App\Enums\ActivityLogCategory;
use App\Models\Procurement\Supplier;
use App\Models\Users\User;
use Illuminate\Database\Eloquent\Model;

class SupplierCreditService
{
    /**
     * Menambah saldo kredit supplier secara atomik (wajib di dalam `DB::transaction`).
     *
     * @param  array<string, mixed>  $extraProperties
     * @return array{supplier: Supplier, balance_before: float, balance_after: float}
     */
    public function addCredit(
        int $supplierId,
        float $amount,
        User $actor,
        string $description,
        ?Model $reference = null,
        array $extraProperties = [],
    ): array {
        /** @var Supplier $supplier */
        $supplier = Supplier::query()
            ->where('id', $supplierId)
            ->lockForUpdate()
            ->firstOrFail();

        $cleanAmount = round(max(0.0, $amount), 2);
        $balanceBefore = round((float) $supplier->credit_balance, 2);
        $balanceAfter = round($balanceBefore + $cleanAmount, 2);

        $supplier->credit_balance = $balanceAfter;
        $supplier->save();

        activity(ActivityLogCategory::Supplier->value)
            ->event('updated')
            ->performedOn($supplier)
            ->causedBy($actor)
            ->withProperties([
                'old_credit_balance' => $balanceBefore,
                'new_credit_balance' => $balanceAfter,
                'credit_delta' => $cleanAmount,
                'reference_type' => $reference?->getMorphClass(),
                'reference_id' => $reference?->getKey(),
                ...$extraProperties,
            ])
            ->log($description);

        return [
            'supplier' => $supplier,
            'balance_before' => $balanceBefore,
            'balance_after' => $balanceAfter,
        ];
    }
}
