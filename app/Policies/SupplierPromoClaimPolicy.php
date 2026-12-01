<?php

namespace App\Policies;

use App\Enums\UserRoles;
use App\Models\User;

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
