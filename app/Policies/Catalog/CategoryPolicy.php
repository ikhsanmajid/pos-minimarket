<?php

namespace App\Policies\Catalog;

use App\Enums\UserRoles;
use App\Models\Catalog\Category;
use App\Models\Users\User;

class CategoryPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Cashier, UserRoles::Warehouse, UserRoles::Supervisor]);
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Category $category): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Cashier, UserRoles::Warehouse, UserRoles::Supervisor]);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Warehouse]);
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Category $category): bool
    {
        return $user->hasRoles([UserRoles::Admin, UserRoles::Warehouse]);
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Category $category): bool
    {
        return $user->hasRoles([UserRoles::Admin]);
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Category $category): bool
    {
        return $user->hasRoles([UserRoles::Admin]);
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Category $category): bool
    {
        return $user->hasRoles([UserRoles::Admin]);
    }
}
