<?php

namespace App\Policies\Settings;

use App\Enums\UserRoles;
use App\Models\Settings\StoreSetting;
use App\Models\Users\User;

class StoreSettingPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function view(User $user, StoreSetting $storeSetting): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }

    public function update(User $user, StoreSetting $storeSetting): bool
    {
        return $user->hasRoles(UserRoles::Admin);
    }
}
