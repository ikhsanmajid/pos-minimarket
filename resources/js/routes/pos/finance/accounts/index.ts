import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/finance/accounts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::index
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:19
 * @route '/pos/finance/accounts'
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
* @see \App\Http\Controllers\Finance\FinancialAccountController::store
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:143
 * @route '/pos/finance/accounts'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/finance/accounts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::store
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:143
 * @route '/pos/finance/accounts'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::store
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:143
 * @route '/pos/finance/accounts'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::store
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:143
 * @route '/pos/finance/accounts'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::store
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:143
 * @route '/pos/finance/accounts'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::update
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:151
 * @route '/pos/finance/accounts/{financialAccount}'
 */
export const update = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/pos/finance/accounts/{financialAccount}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::update
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:151
 * @route '/pos/finance/accounts/{financialAccount}'
 */
update.url = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { financialAccount: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { financialAccount: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    financialAccount: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        financialAccount: typeof args.financialAccount === 'object'
                ? args.financialAccount.id
                : args.financialAccount,
                }

    return update.definition.url
            .replace('{financialAccount}', parsedArgs.financialAccount.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::update
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:151
 * @route '/pos/finance/accounts/{financialAccount}'
 */
update.patch = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::update
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:151
 * @route '/pos/finance/accounts/{financialAccount}'
 */
    const updateForm = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::update
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:151
 * @route '/pos/finance/accounts/{financialAccount}'
 */
        updateForm.patch = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Finance\FinancialAccountController::destroy
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:162
 * @route '/pos/finance/accounts/{financialAccount}'
 */
export const destroy = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/finance/accounts/{financialAccount}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::destroy
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:162
 * @route '/pos/finance/accounts/{financialAccount}'
 */
destroy.url = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { financialAccount: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { financialAccount: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    financialAccount: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        financialAccount: typeof args.financialAccount === 'object'
                ? args.financialAccount.id
                : args.financialAccount,
                }

    return destroy.definition.url
            .replace('{financialAccount}', parsedArgs.financialAccount.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialAccountController::destroy
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:162
 * @route '/pos/finance/accounts/{financialAccount}'
 */
destroy.delete = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::destroy
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:162
 * @route '/pos/finance/accounts/{financialAccount}'
 */
    const destroyForm = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialAccountController::destroy
 * @see app/Http/Controllers/Finance/FinancialAccountController.php:162
 * @route '/pos/finance/accounts/{financialAccount}'
 */
        destroyForm.delete = (args: { financialAccount: number | { id: number } } | [financialAccount: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const accounts = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default accounts