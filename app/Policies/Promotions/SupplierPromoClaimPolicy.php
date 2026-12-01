<?php

namespace App\Policies\Promotions;

use App\Enums\UserRoles;
use App\Models\Users\User;

class SupplierPromoClaimPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor]);
    }

    public function settle(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor]);
    }
}
