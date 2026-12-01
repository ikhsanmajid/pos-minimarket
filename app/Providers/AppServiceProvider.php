<?php

namespace App\Providers;

use App\Models\Catalog\Category;
use App\Models\Catalog\Product;
use App\Models\Catalog\ProductMemberPrice;
use App\Models\Catalog\ProductPriceTier;
use App\Models\Catalog\ProductUnit;
use App\Models\Finance\AccountPayable;
use App\Models\Finance\FinancialAccount;
use App\Models\Finance\FinancialCategory;
use App\Models\Finance\FinancialTransaction;
use App\Models\Finance\PayablePayment;
use App\Models\Inventory\StockAdjustment;
use App\Models\Inventory\StockMovement;
use App\Models\Inventory\StockOpname;
use App\Models\Inventory\StockOpnameItem;
use App\Models\Loyalty\Customer;
use App\Models\Loyalty\CustomerPointLedger;
use App\Models\Pos\HeldTransaction;
use App\Models\Pos\SalesReturn;
use App\Models\Pos\SalesReturnItem;
use App\Models\Pos\Transaction;
use App\Models\Pos\TransactionDetail;
use App\Models\Pos\TransactionPayment;
use App\Models\Procurement\PurchaseOrder;
use App\Models\Procurement\PurchaseOrderItem;
use App\Models\Procurement\PurchaseOrderReceipt;
use App\Models\Procurement\PurchaseOrderReceiptItem;
use App\Models\Procurement\PurchaseReturn;
use App\Models\Procurement\PurchaseReturnItem;
use App\Models\Procurement\Supplier;
use App\Models\Promotions\AppliedPromotion;
use App\Models\Promotions\Promotion;
use App\Models\Promotions\PromotionBundleItem;
use App\Models\Promotions\PromotionDailyUsage;
use App\Models\Promotions\Voucher;
use App\Models\Promotions\VoucherRedemption;
use App\Models\Settings\StoreSetting;
use App\Models\Shifts\CashierShift;
use App\Models\Shifts\CashRegister;
use App\Models\Shifts\ShiftCashMovement;
use App\Models\Users\User;
use App\Policies\Reports\ReportPolicy;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        if ($this->app->environment('production')) {
            URL::forceScheme('https');
        }

        $this->configureDefaults();
        $this->registerMorphMap();
        $this->registerReportGates();
    }

    protected function registerMorphMap(): void
    {
        Relation::morphMap([
            'App\Models\User' => User::class,
            'App\Models\StoreSetting' => StoreSetting::class,
            'App\Models\Category' => Category::class,
            'App\Models\Product' => Product::class,
            'App\Models\ProductUnit' => ProductUnit::class,
            'App\Models\ProductMemberPrice' => ProductMemberPrice::class,
            'App\Models\ProductPriceTier' => ProductPriceTier::class,
            'App\Models\StockAdjustment' => StockAdjustment::class,
            'App\Models\StockMovement' => StockMovement::class,
            'App\Models\StockOpname' => StockOpname::class,
            'App\Models\StockOpnameItem' => StockOpnameItem::class,
            'App\Models\Supplier' => Supplier::class,
            'App\Models\PurchaseOrder' => PurchaseOrder::class,
            'App\Models\PurchaseOrderItem' => PurchaseOrderItem::class,
            'App\Models\PurchaseOrderReceipt' => PurchaseOrderReceipt::class,
            'App\Models\PurchaseOrderReceiptItem' => PurchaseOrderReceiptItem::class,
            'App\Models\PurchaseReturn' => PurchaseReturn::class,
            'App\Models\PurchaseReturnItem' => PurchaseReturnItem::class,
            'App\Models\Transaction' => Transaction::class,
            'App\Models\TransactionDetail' => TransactionDetail::class,
            'App\Models\TransactionPayment' => TransactionPayment::class,
            'App\Models\HeldTransaction' => HeldTransaction::class,
            'App\Models\SalesReturn' => SalesReturn::class,
            'App\Models\SalesReturnItem' => SalesReturnItem::class,
            'App\Models\CashierShift' => CashierShift::class,
            'App\Models\CashRegister' => CashRegister::class,
            'App\Models\ShiftCashMovement' => ShiftCashMovement::class,
            'App\Models\Promotion' => Promotion::class,
            'App\Models\PromotionBundleItem' => PromotionBundleItem::class,
            'App\Models\PromotionDailyUsage' => PromotionDailyUsage::class,
            'App\Models\AppliedPromotion' => AppliedPromotion::class,
            'App\Models\Voucher' => Voucher::class,
            'App\Models\VoucherRedemption' => VoucherRedemption::class,
            'App\Models\Customer' => Customer::class,
            'App\Models\CustomerPointLedger' => CustomerPointLedger::class,
            'App\Models\AccountPayable' => AccountPayable::class,
            'App\Models\PayablePayment' => PayablePayment::class,
            'App\Models\FinancialAccount' => FinancialAccount::class,
            'App\Models\FinancialCategory' => FinancialCategory::class,
            'App\Models\FinancialTransaction' => FinancialTransaction::class,
        ]);
    }

    protected function registerReportGates(): void
    {
        Gate::define('reports.sales', [ReportPolicy::class, 'viewSales']);
        Gate::define('reports.profit-loss', [ReportPolicy::class, 'viewProfitLoss']);
        Gate::define('reports.stock', [ReportPolicy::class, 'viewStock']);
        Gate::define('reports.finance', [ReportPolicy::class, 'viewFinance']);
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        Factory::guessFactoryNamesUsing(static function (string $modelName): string {
            return 'Database\\Factories\\'.class_basename($modelName).'Factory';
        });

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
