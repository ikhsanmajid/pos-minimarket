<?php

namespace App\Policies\Finance;

use App\Enums\PaymentStatus;
use App\Enums\UserRoles;
use App\Models\Finance\AccountPayable;
use App\Models\Users\User;

class AccountPayablePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function view(User $user, AccountPayable $accountPayable): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function recordPayment(User $user, AccountPayable $accountPayable): bool
    {
        if ($accountPayable->status === PaymentStatus::Paid) {
            return false;
        }

        if ($accountPayable->purchaseOrder?->isLocked()) {
            return false;
        }

        return $user->hasRoles(UserRoles::Admin);
    }
}
