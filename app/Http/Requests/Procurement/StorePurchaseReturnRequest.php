<?php

namespace App\Http\Requests\Procurement;

use App\Enums\PurchaseReturnReason;
use App\Enums\PurchaseReturnSettlementType;
use App\Models\Procurement\PurchaseReturn;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePurchaseReturnRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', PurchaseReturn::class) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $settlementType = (string) $this->input('settlement_type');

        return [
            'purchase_order_receipt_id' => ['required', 'integer', 'exists:purchase_order_receipts,id'],
            'settlement_type' => [
                'required',
                'string',
                Rule::in(array_column(PurchaseReturnSettlementType::cases(), 'value')),
            ],
            'financial_account_id' => [
                Rule::requiredIf($settlementType === PurchaseReturnSettlementType::CashRefund->value),
                'nullable',
                'integer',
                'exists:financial_accounts,id',
            ],
            'reason' => [
                'required',
                'string',
                Rule::in(array_column(PurchaseReturnReason::cases(), 'value')),
            ],
            'notes' => ['nullable', 'string', 'max:2000'],
            'save_as_draft' => ['nullable', 'boolean'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.purchase_order_receipt_item_id' => ['required', 'integer', 'exists:purchase_order_receipt_items,id'],
            'items.*.qty' => ['required', 'integer', 'min:1'],
            'items.*.item_notes' => ['nullable', 'string', 'max:500'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'purchase_order_receipt_id.required' => 'Pilih dokumen penerimaan barang (LPB) asal terlebih dahulu.',
            'settlement_type.required' => 'Pilih metode penyelesaian retur.',
            'financial_account_id.required' => 'Pilih akun keuangan tujuan untuk pengembalian dana.',
            'reason.required' => 'Pilih alasan retur barang.',
            'items.required' => 'Pilih minimal 1 item barang untuk diretur.',
            'items.min' => 'Pilih minimal 1 item barang untuk diretur.',
            'items.*.qty.min' => 'Jumlah retur minimal 1.',
        ];
    }
}
