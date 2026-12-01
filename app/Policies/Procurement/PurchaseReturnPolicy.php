<?php

namespace App\Policies\Procurement;

use App\Enums\PurchaseReturnStatus;
use App\Enums\UserRoles;
use App\Models\Procurement\PurchaseReturn;
use App\Models\Users\User;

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
