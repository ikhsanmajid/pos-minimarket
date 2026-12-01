<?php

namespace App\Http\Requests\Loyalty;

use App\Enums\CustomerTier;
use App\Models\Loyalty\Customer;
use App\Services\Loyalty\CustomerService;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCustomerRequest extends FormRequest
{
    public function authorize(): bool
    {
        $customer = $this->route('customer');

        return $customer instanceof Customer && ($this->user()?->can('update', $customer) ?? false);
    }

    protected function prepareForValidation(): void
    {
        $memberCode = $this->input('member_code');
        $phone = $this->input('phone');
        $email = $this->input('email');

        $this->merge([
            'member_code' => is_string($memberCode) && trim($memberCode) !== ''
                ? strtoupper(trim($memberCode))
                : null,
            'phone' => CustomerService::normalizePhone(is_string($phone) ? $phone : null),
            'email' => is_string($email) && trim($email) !== ''
                ? strtolower(trim($email))
                : null,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $customer = $this->route('customer');
        $customerId = $customer instanceof Customer ? $customer->id : null;

        return [
            'member_code' => [
                'nullable',
                'string',
                'max:30',
                Rule::unique('customers', 'member_code')
                    ->ignore($customerId)
                    ->whereNull('deleted_at'),
            ],
            'name' => ['required', 'string', 'max:150'],
            'phone' => [
                'nullable',
                'string',
                'max:30',
                Rule::unique('customers', 'phone')
                    ->ignore($customerId)
                    ->whereNull('deleted_at'),
            ],
            'email' => ['nullable', 'email', 'max:150'],
            'address' => ['nullable', 'string', 'max:1000'],
            'points' => ['nullable', 'integer', 'min:0'],
            'tier' => ['nullable', 'string', Rule::in(array_column(CustomerTier::cases(), 'value'))],
            'birth_date' => ['nullable', 'date', 'before_or_equal:today'],
            'is_active' => ['sometimes', 'boolean'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'member_code.unique' => 'Kode member sudah digunakan oleh pelanggan aktif lain.',
            'name.required' => 'Nama pelanggan wajib diisi.',
            'phone.unique' => 'Nomor HP sudah terdaftar pada pelanggan aktif lain.',
            'email.email' => 'Format alamat email tidak valid.',
            'points.integer' => 'Poin harus berupa bilangan bulat.',
            'points.min' => 'Poin tidak boleh kurang dari 0.',
        ];
    }
}
