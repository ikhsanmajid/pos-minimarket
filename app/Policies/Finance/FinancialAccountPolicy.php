<?php

namespace App\Policies\Finance;

use App\Enums\UserRoles;
use App\Models\Finance\FinancialAccount;
use App\Models\Users\User;

class FinancialAccountPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function view(User $user, FinancialAccount $financialAccount): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function create(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function update(User $user, FinancialAccount $financialAccount): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function delete(User $user, FinancialAccount $financialAccount): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }
}
