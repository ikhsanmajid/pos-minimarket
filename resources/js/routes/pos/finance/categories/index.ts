import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/finance/categories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::index
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:22
 * @route '/pos/finance/categories'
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
* @see \App\Http\Controllers\Finance\FinancialCategoryController::store
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:108
 * @route '/pos/finance/categories'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/finance/categories',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::store
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:108
 * @route '/pos/finance/categories'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::store
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:108
 * @route '/pos/finance/categories'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::store
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:108
 * @route '/pos/finance/categories'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::store
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:108
 * @route '/pos/finance/categories'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::update
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:116
 * @route '/pos/finance/categories/{financialCategory}'
 */
export const update = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/pos/finance/categories/{financialCategory}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::update
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:116
 * @route '/pos/finance/categories/{financialCategory}'
 */
update.url = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { financialCategory: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { financialCategory: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    financialCategory: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        financialCategory: typeof args.financialCategory === 'object'
                ? args.financialCategory.id
                : args.financialCategory,
                }

    return update.definition.url
            .replace('{financialCategory}', parsedArgs.financialCategory.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::update
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:116
 * @route '/pos/finance/categories/{financialCategory}'
 */
update.patch = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::update
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:116
 * @route '/pos/finance/categories/{financialCategory}'
 */
    const updateForm = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::update
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:116
 * @route '/pos/finance/categories/{financialCategory}'
 */
        updateForm.patch = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Finance\FinancialCategoryController::destroy
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:124
 * @route '/pos/finance/categories/{financialCategory}'
 */
export const destroy = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/finance/categories/{financialCategory}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::destroy
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:124
 * @route '/pos/finance/categories/{financialCategory}'
 */
destroy.url = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { financialCategory: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { financialCategory: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    financialCategory: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        financialCategory: typeof args.financialCategory === 'object'
                ? args.financialCategory.id
                : args.financialCategory,
                }

    return destroy.definition.url
            .replace('{financialCategory}', parsedArgs.financialCategory.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::destroy
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:124
 * @route '/pos/finance/categories/{financialCategory}'
 */
destroy.delete = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::destroy
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:124
 * @route '/pos/finance/categories/{financialCategory}'
 */
    const destroyForm = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialCategoryController::destroy
 * @see app/Http/Controllers/Finance/FinancialCategoryController.php:124
 * @route '/pos/finance/categories/{financialCategory}'
 */
        destroyForm.delete = (args: { financialCategory: number | { id: number } } | [financialCategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const categories = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default categories