import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/inventory/stock-adjustments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::index
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:27
 * @route '/pos/inventory/stock-adjustments'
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
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::store
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:162
 * @route '/pos/inventory/stock-adjustments'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/inventory/stock-adjustments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::store
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:162
 * @route '/pos/inventory/stock-adjustments'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::store
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:162
 * @route '/pos/inventory/stock-adjustments'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::store
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:162
 * @route '/pos/inventory/stock-adjustments'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::store
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:162
 * @route '/pos/inventory/stock-adjustments'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::approve
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:179
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/approve'
 */
export const approve = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/pos/inventory/stock-adjustments/{stockAdjustment}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::approve
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:179
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/approve'
 */
approve.url = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stockAdjustment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { stockAdjustment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    stockAdjustment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stockAdjustment: typeof args.stockAdjustment === 'object'
                ? args.stockAdjustment.id
                : args.stockAdjustment,
                }

    return approve.definition.url
            .replace('{stockAdjustment}', parsedArgs.stockAdjustment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::approve
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:179
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/approve'
 */
approve.post = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::approve
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:179
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/approve'
 */
    const approveForm = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approve.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::approve
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:179
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/approve'
 */
        approveForm.post = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approve.url(args, options),
            method: 'post',
        })
    
    approve.form = approveForm
/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::reject
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:192
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/reject'
 */
export const reject = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

reject.definition = {
    methods: ["post"],
    url: '/pos/inventory/stock-adjustments/{stockAdjustment}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::reject
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:192
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/reject'
 */
reject.url = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stockAdjustment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { stockAdjustment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    stockAdjustment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stockAdjustment: typeof args.stockAdjustment === 'object'
                ? args.stockAdjustment.id
                : args.stockAdjustment,
                }

    return reject.definition.url
            .replace('{stockAdjustment}', parsedArgs.stockAdjustment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::reject
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:192
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/reject'
 */
reject.post = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::reject
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:192
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/reject'
 */
    const rejectForm = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reject.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockAdjustmentController::reject
 * @see app/Http/Controllers/Inventory/StockAdjustmentController.php:192
 * @route '/pos/inventory/stock-adjustments/{stockAdjustment}/reject'
 */
        rejectForm.post = (args: { stockAdjustment: number | { id: number } } | [stockAdjustment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reject.url(args, options),
            method: 'post',
        })
    
    reject.form = rejectForm
const adjustments = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
approve: Object.assign(approve, approve),
reject: Object.assign(reject, reject),
}

export default adjustments