<?php

namespace App\Services\Finance;

use App\Enums\FinancialAccountType;
use App\Enums\FinancialTransactionType;
use App\Models\Finance\FinancialAccount;
use App\Models\Finance\FinancialCategory;
use App\Models\Finance\FinancialTransaction;
use App\Models\Users\User;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;

class FinancialLedgerService
{
    /**
     * Satu-satunya pintu mutasi saldo `FinancialAccount` dan pencatatan buku besar `FinancialTransaction`.
     * Wajib dipanggil di dalam `DB::transaction(...)` dengan `$account` yang sudah dikunci `lockForUpdate()`.
     */
    public function postMutation(
        FinancialAccount $account,
        FinancialTransactionType $type,
        float $amount,
        FinancialCategory $category,
        string $description,
        User $actor,
        ?Model $reference = null,
        ?CarbonInterface $transactionDate = null,
        ?string $notes = null,
    ): FinancialTransaction {
        $cleanAmount = round(max(0.0, $amount), 2);
        $balanceBefore = round((float) $account->current_balance, 2);
        $balanceAfter = $type === FinancialTransactionType::In
            ? round($balanceBefore + $cleanAmount, 2)
            : round($balanceBefore - $cleanAmount, 2);

        $account->current_balance = $balanceAfter;
        $account->save();

        return FinancialTransaction::create([
            'financial_account_id' => $account->id,
            'financial_category_id' => $category->id,
            'type' => $type,
            'amount' => $cleanAmount,
            'balance_before' => $balanceBefore,
            'balance_after' => $balanceAfter,
            'transaction_date' => $transactionDate ?? now(),
            'description' => $description,
            'reference_type' => $reference?->getMorphClass(),
            'reference_id' => $reference?->getKey(),
            'user_id' => $actor->id,
            'notes' => $notes,
        ]);
    }

    /**
     * Mengunci dan mengembalikan akun kas (laci atau brankas).
     */
    public function resolveLockedCashAccount(?int $accountId = null, bool $preferSafe = false): ?FinancialAccount
    {
        if ($accountId !== null) {
            /** @var FinancialAccount|null $exact */
            $exact = FinancialAccount::query()
                ->where('id', $accountId)
                ->where('is_active', true)
                ->lockForUpdate()
                ->first();

            if ($exact instanceof FinancialAccount) {
                return $exact;
            }
        }

        if ($preferSafe) {
            /** @var FinancialAccount|null $safe */
            $safe = FinancialAccount::query()
                ->where('type', FinancialAccountType::Cash->value)
                ->where('is_active', true)
                ->where('code', 'KAS-002')
                ->lockForUpdate()
                ->first();

            if ($safe instanceof FinancialAccount) {
                return $safe;
            }
        }

        /** @var FinancialAccount|null $drawer */
        $drawer = FinancialAccount::query()
            ->where('type', FinancialAccountType::Cash->value)
            ->where('is_active', true)
            ->orderByDesc('is_default')
            ->orderBy('id')
            ->lockForUpdate()
            ->first();

        return $drawer;
    }

    /**
     * Mengunci dan mengembalikan akun non-tunai (Bank / E-Wallet) untuk transaksi non-cash.
     */
    public function resolveLockedNonCashAccount(?int $accountId = null): ?FinancialAccount
    {
        if ($accountId !== null) {
            /** @var FinancialAccount|null $exact */
            $exact = FinancialAccount::query()
                ->where('id', $accountId)
                ->where('is_active', true)
                ->lockForUpdate()
                ->first();

            if ($exact instanceof FinancialAccount) {
                return $exact;
            }
        }

        /** @var FinancialAccount|null $fallback */
        $fallback = FinancialAccount::query()
            ->whereIn('type', [FinancialAccountType::Bank->value, FinancialAccountType::Ewallet->value])
            ->where('is_active', true)
            ->orderByDesc('is_default')
            ->orderBy('id')
            ->lockForUpdate()
            ->first();

        return $fallback;
    }
}
