import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/finance/supplier-claims',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::index
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:31
 * @route '/pos/finance/supplier-claims'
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
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::settle
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:248
 * @route '/pos/finance/supplier-claims/settle'
 */
export const settle = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: settle.url(options),
    method: 'post',
})

settle.definition = {
    methods: ["post"],
    url: '/pos/finance/supplier-claims/settle',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::settle
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:248
 * @route '/pos/finance/supplier-claims/settle'
 */
settle.url = (options?: RouteQueryOptions) => {
    return settle.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::settle
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:248
 * @route '/pos/finance/supplier-claims/settle'
 */
settle.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: settle.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::settle
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:248
 * @route '/pos/finance/supplier-claims/settle'
 */
    const settleForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: settle.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\SupplierPromoClaimController::settle
 * @see app/Http/Controllers/Promotions/SupplierPromoClaimController.php:248
 * @route '/pos/finance/supplier-claims/settle'
 */
        settleForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: settle.url(options),
            method: 'post',
        })
    
    settle.form = settleForm
const supplierClaims = {
    index: Object.assign(index, index),
settle: Object.assign(settle, settle),
}

export default supplierClaims