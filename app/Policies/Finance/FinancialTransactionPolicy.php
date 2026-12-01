<?php

namespace App\Policies\Finance;

use App\Enums\UserRoles;
use App\Models\Finance\FinancialTransaction;
use App\Models\Users\User;

class FinancialTransactionPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function view(User $user, FinancialTransaction $financialTransaction): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function create(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }
}
