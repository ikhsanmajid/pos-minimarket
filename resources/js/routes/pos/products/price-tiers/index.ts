import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::store
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:16
 * @route '/pos/products/{product}/price-tiers'
 */
export const store = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/products/{product}/price-tiers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::store
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:16
 * @route '/pos/products/{product}/price-tiers'
 */
store.url = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { product: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { product: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                }

    return store.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::store
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:16
 * @route '/pos/products/{product}/price-tiers'
 */
store.post = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::store
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:16
 * @route '/pos/products/{product}/price-tiers'
 */
    const storeForm = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::store
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:16
 * @route '/pos/products/{product}/price-tiers'
 */
        storeForm.post = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::update
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:30
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
export const update = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/pos/products/{product}/price-tiers/{priceTier}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::update
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:30
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
update.url = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                    priceTier: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                                priceTier: typeof args.priceTier === 'object'
                ? args.priceTier.id
                : args.priceTier,
                }

    return update.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace('{priceTier}', parsedArgs.priceTier.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::update
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:30
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
update.patch = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::update
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:30
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
    const updateForm = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::update
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:30
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
        updateForm.patch = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::destroy
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:46
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
export const destroy = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/products/{product}/price-tiers/{priceTier}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::destroy
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:46
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
destroy.url = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                    priceTier: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                                priceTier: typeof args.priceTier === 'object'
                ? args.priceTier.id
                : args.priceTier,
                }

    return destroy.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace('{priceTier}', parsedArgs.priceTier.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::destroy
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:46
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
destroy.delete = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::destroy
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:46
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
    const destroyForm = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Catalog\ProductPriceTierController::destroy
 * @see app/Http/Controllers/Catalog/ProductPriceTierController.php:46
 * @route '/pos/products/{product}/price-tiers/{priceTier}'
 */
        destroyForm.delete = (args: { product: number | { id: number }, priceTier: number | { id: number } } | [product: number | { id: number }, priceTier: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const priceTiers = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default priceTiers