<?php

namespace App\Policies\Pos;

use App\Enums\UserRoles;
use App\Models\Pos\SalesReturn;
use App\Models\Users\User;

class SalesReturnPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Cashier]);
    }

    public function view(User $user, SalesReturn $salesReturn): bool
    {
        if ($user->hasRoles([UserRoles::Admin, UserRoles::Supervisor])) {
            return true;
        }

        return $user->hasRoles(UserRoles::Cashier) && $salesReturn->processed_by === $user->id;
    }

    public function create(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Cashier]);
    }
}
