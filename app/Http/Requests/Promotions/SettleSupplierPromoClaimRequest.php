<?php

namespace App\Http\Requests\Promotions;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;

class SettleSupplierPromoClaimRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('reports.finance');
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'exists:applied_promotions,id'],
            'action' => ['required', 'string', 'in:mark_claimed,settle'],
            'settlement_method' => ['required_if:action,settle', 'nullable', 'string', 'in:credit_note,free_goods,transfer_reimburse'],
            'account_payable_id' => ['nullable', 'integer', 'exists:account_payables,id'],
            'product_id' => ['nullable', 'integer', 'exists:products,id'],
            'product_qty' => ['nullable', 'integer', 'min:1'],
            'financial_account_id' => ['nullable', 'integer', 'exists:financial_accounts,id'],
            'financial_category_id' => ['nullable', 'integer', 'exists:financial_categories,id'],
            'claim_reference' => ['nullable', 'string', 'max:100'],
            'claim_notes' => ['nullable', 'string', 'max:500'],
        ];
    }
}
