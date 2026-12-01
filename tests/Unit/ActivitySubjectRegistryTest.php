<?php

use App\Enums\ActivityLogCategory;
use App\Models\Procurement\PurchaseReturn;
use App\Models\Promotions\AppliedPromotion;
use App\Services\Audit\ActivitySubjectRegistry;

test('categoryForSubject maps all registered models including PurchaseReturn and AppliedPromotion', function (): void {
    expect(ActivitySubjectRegistry::categoryForSubject(PurchaseReturn::class))
        ->toBe(ActivityLogCategory::PurchaseOrder)
        ->and(ActivitySubjectRegistry::categoryForSubject(AppliedPromotion::class))
        ->toBe(ActivityLogCategory::Promotion)
        ->and(ActivitySubjectRegistry::categoryForSubject(null))
        ->toBeNull();

    foreach (ActivitySubjectRegistry::registeredModelClasses() as $modelClass) {
        expect(ActivitySubjectRegistry::categoryForSubject($modelClass))
            ->toBeInstanceOf(ActivityLogCategory::class);
    }
});

test('subjectLabel returns Indonesian labels for known models and basename fallback for unknown', function (): void {
    expect(ActivitySubjectRegistry::subjectLabel(PurchaseReturn::class))->toBe('Retur Pembelian (NRB)')
        ->and(ActivitySubjectRegistry::subjectLabel(AppliedPromotion::class))->toBe('Klaim Promo Supplier')
        ->and(ActivitySubjectRegistry::subjectLabel('App\\Models\\CustomWidget'))->toBe('CustomWidget')
        ->and(ActivitySubjectRegistry::subjectLabel(null))->toBe('Data');
});

test('resolveCategoryLabel prioritizes explicit non-default log_name and falls back to subject_type', function (): void {
    expect(ActivitySubjectRegistry::resolveCategoryLabel('finance', null))->toBe('Keuangan')
        ->and(ActivitySubjectRegistry::resolveCategoryLabel('default', PurchaseReturn::class))->toBe('Purchase Order')
        ->and(ActivitySubjectRegistry::resolveCategoryLabel('custom_event', null))->toBe('Custom_event');
});
