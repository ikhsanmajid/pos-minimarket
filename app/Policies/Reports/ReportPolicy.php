<?php

namespace App\Policies\Reports;

use App\Enums\UserRoles;
use App\Models\Users\User;

class ReportPolicy
{
    public function viewSales(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor]);
    }

    public function viewProfitLoss(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function viewStock(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Supervisor, UserRoles::Warehouse]);
    }

    public function viewFinance(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }
}
