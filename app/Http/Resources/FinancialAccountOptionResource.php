<?php

namespace App\Http\Resources;

use App\Enums\FinancialAccountType;
use App\Models\Finance\FinancialAccount;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin FinancialAccount
 */
class FinancialAccountOptionResource extends JsonResource
{
    /**
     * @return array{
     *     id: int,
     *     code: string|null,
     *     name: string,
     *     type: string,
     *     type_label: string,
     *     current_balance: float,
     *     is_default: bool
     * }
     */
    public function toArray(Request $request): array
    {
        $rawType = $this->resource->getAttribute('type');
        $typeEnum = $rawType instanceof FinancialAccountType
            ? $rawType
            : FinancialAccountType::tryFrom((string) $rawType);

        return [
            'id' => $this->id,
            'code' => $this->code,
            'name' => $this->name,
            'type' => $typeEnum !== null ? $typeEnum->value : (string) $rawType,
            'type_label' => $typeEnum !== null ? $typeEnum->label() : (string) $rawType,
            'current_balance' => (float) $this->current_balance,
            'is_default' => (bool) $this->is_default,
        ];
    }
}
