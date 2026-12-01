<?php

namespace App\Models\Promotions;

use App\Enums\PromotionFunding;
use App\Models\Catalog\Product;
use App\Models\Finance\AccountPayable;
use App\Models\Finance\FinancialAccount;
use App\Models\Finance\FinancialTransaction;
use App\Models\Pos\Transaction;
use App\Models\Pos\TransactionDetail;
use App\Models\Procurement\Supplier;
use App\Models\Users\User;
use App\Support\CoFundingSplitCalculator;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $transaction_id
 * @property int|null $transaction_detail_id
 * @property int|null $promotion_id
 * @property int|null $voucher_id
 * @property string $type
 * @property PromotionFunding $funding
 * @property string $discount_amount
 * @property string $description_snapshot
 * @property array<string, mixed>|null $meta
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Table('applied_promotions')]
#[Fillable([
    'transaction_id',
    'transaction_detail_id',
    'promotion_id',
    'voucher_id',
    'type',
    'funding',
    'supplier_id',
    'discount_amount',
    'store_discount_amount',
    'supplier_discount_amount',
    'claim_status',
    'settlement_method',
    'settled_account_payable_id',
    'settled_product_id',
    'settled_product_qty',
    'settled_financial_account_id',
    'settled_financial_transaction_id',
    'settled_by',
    'claimed_at',
    'claim_reference',
    'claim_notes',
    'description_snapshot',
    'meta',
])]
class AppliedPromotion extends Model
{
    protected static function booted(): void
    {
        static::creating(function (AppliedPromotion $model): void {
            $attributes = $model->getAttributes();
            if (
                array_key_exists('claim_status', $attributes)
                && (array_key_exists('store_discount_amount', $attributes) || array_key_exists('supplier_discount_amount', $attributes))
            ) {
                return;
            }

            $discount = round((float) ($model->discount_amount ?? 0), 2);
            $fundingVal = $model->funding->value;

            $storeShare = null;
            $supplierId = $model->supplier_id;

            if ($fundingVal !== PromotionFunding::Store->value) {
                if ($model->promotion_id !== null) {
                    $promo = Promotion::query()
                        ->select(['id', 'supplier_id', 'store_share_percent'])
                        ->find($model->promotion_id);
                    if ($promo !== null) {
                        $supplierId = $supplierId ?? $promo->supplier_id;
                        $storeShare = (float) $promo->store_share_percent;
                    }
                } elseif ($model->voucher_id !== null) {
                    $voucher = Voucher::query()
                        ->select(['id', 'supplier_id', 'store_share_percent'])
                        ->find($model->voucher_id);
                    if ($voucher !== null) {
                        $supplierId = $supplierId ?? $voucher->supplier_id;
                        $storeShare = (float) $voucher->store_share_percent;
                    }
                }
            }

            $split = CoFundingSplitCalculator::splitDiscount($discount, $fundingVal, $supplierId, $storeShare);

            $model->supplier_id = $split['supplier_id'] !== null ? max(0, $split['supplier_id']) : null;
            $model->store_discount_amount = $split['store_discount_amount'];
            $model->supplier_discount_amount = $split['supplier_discount_amount'];
            $model->claim_status = $split['claim_status'];
        });
    }

    protected function casts(): array
    {
        return [
            'funding' => PromotionFunding::class,
            'discount_amount' => 'decimal:2',
            'store_discount_amount' => 'decimal:2',
            'supplier_discount_amount' => 'decimal:2',
            'claimed_at' => 'datetime',
            'meta' => 'array',
        ];
    }

    /** @return BelongsTo<Supplier, $this> */
    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Supplier::class);
    }

    /** @return BelongsTo<AccountPayable, $this> */
    public function settledAccountPayable(): BelongsTo
    {
        return $this->belongsTo(AccountPayable::class, 'settled_account_payable_id');
    }

    /** @return BelongsTo<Product, $this> */
    public function settledProduct(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'settled_product_id');
    }

    /** @return BelongsTo<FinancialAccount, $this> */
    public function settledFinancialAccount(): BelongsTo
    {
        return $this->belongsTo(FinancialAccount::class, 'settled_financial_account_id');
    }

    /** @return BelongsTo<FinancialTransaction, $this> */
    public function settledFinancialTransaction(): BelongsTo
    {
        return $this->belongsTo(FinancialTransaction::class, 'settled_financial_transaction_id');
    }

    /** @return BelongsTo<User, $this> */
    public function settler(): BelongsTo
    {
        return $this->belongsTo(User::class, 'settled_by');
    }

    /** @return BelongsTo<Transaction, $this> */
    public function transaction(): BelongsTo
    {
        return $this->belongsTo(Transaction::class);
    }

    /** @return BelongsTo<TransactionDetail, $this> */
    public function transactionDetail(): BelongsTo
    {
        return $this->belongsTo(TransactionDetail::class);
    }

    /** @return BelongsTo<Promotion, $this> */
    public function promotion(): BelongsTo
    {
        return $this->belongsTo(Promotion::class);
    }

    /** @return BelongsTo<Voucher, $this> */
    public function voucher(): BelongsTo
    {
        return $this->belongsTo(Voucher::class);
    }
}
