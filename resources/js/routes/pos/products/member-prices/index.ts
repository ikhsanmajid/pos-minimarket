import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::store
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:16
 * @route '/pos/products/{product}/member-prices'
 */
export const store = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/products/{product}/member-prices',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::store
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:16
 * @route '/pos/products/{product}/member-prices'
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
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::store
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:16
 * @route '/pos/products/{product}/member-prices'
 */
store.post = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::store
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:16
 * @route '/pos/products/{product}/member-prices'
 */
    const storeForm = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::store
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:16
 * @route '/pos/products/{product}/member-prices'
 */
        storeForm.post = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::update
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:30
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
export const update = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/pos/products/{product}/member-prices/{memberPrice}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::update
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:30
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
update.url = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                    memberPrice: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                                memberPrice: typeof args.memberPrice === 'object'
                ? args.memberPrice.id
                : args.memberPrice,
                }

    return update.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace('{memberPrice}', parsedArgs.memberPrice.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::update
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:30
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
update.patch = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::update
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:30
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
    const updateForm = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::update
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:30
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
        updateForm.patch = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::destroy
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:49
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
export const destroy = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/products/{product}/member-prices/{memberPrice}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::destroy
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:49
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
destroy.url = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                    memberPrice: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                                memberPrice: typeof args.memberPrice === 'object'
                ? args.memberPrice.id
                : args.memberPrice,
                }

    return destroy.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace('{memberPrice}', parsedArgs.memberPrice.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::destroy
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:49
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
destroy.delete = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::destroy
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:49
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
    const destroyForm = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Catalog\ProductMemberPriceController::destroy
 * @see app/Http/Controllers/Catalog/ProductMemberPriceController.php:49
 * @route '/pos/products/{product}/member-prices/{memberPrice}'
 */
        destroyForm.delete = (args: { product: number | { id: number }, memberPrice: number | { id: number } } | [product: number | { id: number }, memberPrice: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const memberPrices = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default memberPrices