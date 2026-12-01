<?php

namespace App\Policies;

use App\Enums\PurchaseReturnStatus;
use App\Enums\UserRoles;
use App\Models\PurchaseReturn;
use App\Models\User;

class PurchaseReturnPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Warehouse]);
    }

    public function view(User $user, PurchaseReturn $purchaseReturn): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Warehouse]);
    }

    public function create(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Warehouse]);
    }

    public function approve(User $user, PurchaseReturn $purchaseReturn): bool
    {
        if ($purchaseReturn->status !== PurchaseReturnStatus::Draft) {
            return false;
        }

        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor]);
    }

    public function cancel(User $user, PurchaseReturn $purchaseReturn): bool
    {
        if ($purchaseReturn->status !== PurchaseReturnStatus::Draft) {
            return false;
        }

        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor]);
    }

    public function printPdf(User $user, PurchaseReturn $purchaseReturn): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Warehouse]);
    }
}
