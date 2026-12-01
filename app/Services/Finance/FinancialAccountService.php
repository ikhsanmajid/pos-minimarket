<?php

namespace App\Services\Finance;

use App\Models\Finance\FinancialAccount;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class FinancialAccountService
{
    /**
     * Membuat akun kas/bank baru dan mengatur status default secara atomik.
     *
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): FinancialAccount
    {
        return DB::transaction(function () use ($data): FinancialAccount {
            $isDefault = (bool) ($data['is_default'] ?? false);
            if ($isDefault) {
                FinancialAccount::where('is_default', true)->update(['is_default' => false]);
            }

            $openingBalance = round(max(0, (float) ($data['opening_balance'] ?? 0)), 2);

            return FinancialAccount::create([
                'code' => ! empty($data['code']) ? strtoupper(trim((string) $data['code'])) : null,
                'name' => trim((string) $data['name']),
                'type' => $data['type'],
                'account_number' => $data['account_number'] ?? null,
                'bank_name' => $data['bank_name'] ?? null,
                'opening_balance' => $openingBalance,
                'current_balance' => $openingBalance,
                'is_default' => $isDefault,
                'is_active' => (bool) ($data['is_active'] ?? true),
                'notes' => $data['notes'] ?? null,
            ]);
        });
    }

    /**
     * Memperbarui metadata akun kas/bank (current_balance dijaga tetap melalui mutasi transaksi).
     *
     * @param  array<string, mixed>  $data
     */
    public function update(FinancialAccount $account, array $data): FinancialAccount
    {
        return DB::transaction(function () use ($account, $data): FinancialAccount {
            $isDefault = (bool) ($data['is_default'] ?? false);
            if ($isDefault && ! $account->is_default) {
                FinancialAccount::where('id', '!=', $account->id)
                    ->where('is_default', true)
                    ->update(['is_default' => false]);
            }

            $payload = [
                'code' => ! empty($data['code']) ? strtoupper(trim((string) $data['code'])) : $account->code,
                'name' => trim((string) $data['name']),
                'type' => $data['type'],
                'account_number' => $data['account_number'] ?? null,
                'bank_name' => $data['bank_name'] ?? null,
                'is_default' => $isDefault,
                'is_active' => (bool) ($data['is_active'] ?? $account->is_active),
                'notes' => $data['notes'] ?? null,
            ];

            if (array_key_exists('opening_balance', $data) && ! $account->transactions()->exists()) {
                $openingBalance = round(max(0, (float) $data['opening_balance']), 2);
                $payload['opening_balance'] = $openingBalance;
                $payload['current_balance'] = $openingBalance;
            }

            $account->update($payload);

            return $account->refresh();
        });
    }

    /**
     * Menghapus akun kas/bank (ditolak jika sudah memiliki riwayat transaksi).
     */
    public function delete(FinancialAccount $account): void
    {
        if ($account->transactions()->exists() || $account->payablePayments()->exists()) {
            throw ValidationException::withMessages([
                'account' => "Akun {$account->name} sudah memiliki riwayat transaksi keuangan sehingga tidak dapat dihapus. Nonaktifkan saja akun ini.",
            ]);
        }

        $account->delete();
    }
}
