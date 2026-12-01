import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/cash-registers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::index
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:19
 * @route '/pos/cash-registers'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::store
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:138
 * @route '/pos/cash-registers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/cash-registers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::store
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:138
 * @route '/pos/cash-registers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::store
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:138
 * @route '/pos/cash-registers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::store
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:138
 * @route '/pos/cash-registers'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::store
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:138
 * @route '/pos/cash-registers'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
export const update = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pos/cash-registers/{cash_register}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
update.url = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cash_register: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cash_register: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cash_register: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cash_register: typeof args.cash_register === 'object'
                ? args.cash_register.id
                : args.cash_register,
                }

    return update.definition.url
            .replace('{cash_register}', parsedArgs.cash_register.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
update.put = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
update.patch = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
    const updateForm = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
        updateForm.put = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::update
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:145
 * @route '/pos/cash-registers/{cash_register}'
 */
        updateForm.patch = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::destroy
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:163
 * @route '/pos/cash-registers/{cash_register}'
 */
export const destroy = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/cash-registers/{cash_register}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::destroy
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:163
 * @route '/pos/cash-registers/{cash_register}'
 */
destroy.url = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cash_register: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cash_register: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cash_register: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cash_register: typeof args.cash_register === 'object'
                ? args.cash_register.id
                : args.cash_register,
                }

    return destroy.definition.url
            .replace('{cash_register}', parsedArgs.cash_register.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashRegisterController::destroy
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:163
 * @route '/pos/cash-registers/{cash_register}'
 */
destroy.delete = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::destroy
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:163
 * @route '/pos/cash-registers/{cash_register}'
 */
    const destroyForm = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashRegisterController::destroy
 * @see app/Http/Controllers/Shifts/CashRegisterController.php:163
 * @route '/pos/cash-registers/{cash_register}'
 */
        destroyForm.delete = (args: { cash_register: number | { id: number } } | [cash_register: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const cashRegisters = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default cashRegisters