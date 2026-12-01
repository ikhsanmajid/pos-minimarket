import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import voucher from './voucher'
import held from './held'
/**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/cashier',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\PosController::index
 * @see app/Http/Controllers/Pos/PosController.php:45
 * @route '/pos/cashier'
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
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
export const lookup = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lookup.url(options),
    method: 'get',
})

lookup.definition = {
    methods: ["get","head"],
    url: '/pos/cashier/lookup',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
lookup.url = (options?: RouteQueryOptions) => {
    return lookup.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
lookup.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lookup.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
lookup.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: lookup.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
    const lookupForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: lookup.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
        lookupForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: lookup.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\PosController::lookup
 * @see app/Http/Controllers/Pos/PosController.php:139
 * @route '/pos/cashier/lookup'
 */
        lookupForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: lookup.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    lookup.form = lookupForm
/**
* @see \App\Http\Controllers\Pos\PosController::calculateCart
 * @see app/Http/Controllers/Pos/PosController.php:261
 * @route '/pos/cashier/calculate-cart'
 */
export const calculateCart = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: calculateCart.url(options),
    method: 'post',
})

calculateCart.definition = {
    methods: ["post"],
    url: '/pos/cashier/calculate-cart',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::calculateCart
 * @see app/Http/Controllers/Pos/PosController.php:261
 * @route '/pos/cashier/calculate-cart'
 */
calculateCart.url = (options?: RouteQueryOptions) => {
    return calculateCart.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::calculateCart
 * @see app/Http/Controllers/Pos/PosController.php:261
 * @route '/pos/cashier/calculate-cart'
 */
calculateCart.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: calculateCart.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::calculateCart
 * @see app/Http/Controllers/Pos/PosController.php:261
 * @route '/pos/cashier/calculate-cart'
 */
    const calculateCartForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: calculateCart.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::calculateCart
 * @see app/Http/Controllers/Pos/PosController.php:261
 * @route '/pos/cashier/calculate-cart'
 */
        calculateCartForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: calculateCart.url(options),
            method: 'post',
        })
    
    calculateCart.form = calculateCartForm
/**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
export const checkPromo = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkPromo.url(options),
    method: 'get',
})

checkPromo.definition = {
    methods: ["get","head"],
    url: '/pos/cashier/check-promo',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
checkPromo.url = (options?: RouteQueryOptions) => {
    return checkPromo.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
checkPromo.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkPromo.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
checkPromo.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: checkPromo.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
    const checkPromoForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: checkPromo.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
        checkPromoForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: checkPromo.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\PosController::checkPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
        checkPromoForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: checkPromo.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    checkPromo.form = checkPromoForm
/**
* @see \App\Http\Controllers\Pos\PosController::checkout
 * @see app/Http/Controllers/Pos/PosController.php:484
 * @route '/pos/cashier/checkout'
 */
export const checkout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkout.url(options),
    method: 'post',
})

checkout.definition = {
    methods: ["post"],
    url: '/pos/cashier/checkout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::checkout
 * @see app/Http/Controllers/Pos/PosController.php:484
 * @route '/pos/cashier/checkout'
 */
checkout.url = (options?: RouteQueryOptions) => {
    return checkout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::checkout
 * @see app/Http/Controllers/Pos/PosController.php:484
 * @route '/pos/cashier/checkout'
 */
checkout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkout.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::checkout
 * @see app/Http/Controllers/Pos/PosController.php:484
 * @route '/pos/cashier/checkout'
 */
    const checkoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: checkout.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::checkout
 * @see app/Http/Controllers/Pos/PosController.php:484
 * @route '/pos/cashier/checkout'
 */
        checkoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: checkout.url(options),
            method: 'post',
        })
    
    checkout.form = checkoutForm
/**
* @see \App\Http\Controllers\Pos\HeldCartController::hold
 * @see app/Http/Controllers/Pos/HeldCartController.php:32
 * @route '/pos/cashier/hold'
 */
export const hold = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: hold.url(options),
    method: 'post',
})

hold.definition = {
    methods: ["post"],
    url: '/pos/cashier/hold',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\HeldCartController::hold
 * @see app/Http/Controllers/Pos/HeldCartController.php:32
 * @route '/pos/cashier/hold'
 */
hold.url = (options?: RouteQueryOptions) => {
    return hold.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\HeldCartController::hold
 * @see app/Http/Controllers/Pos/HeldCartController.php:32
 * @route '/pos/cashier/hold'
 */
hold.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: hold.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\HeldCartController::hold
 * @see app/Http/Controllers/Pos/HeldCartController.php:32
 * @route '/pos/cashier/hold'
 */
    const holdForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: hold.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\HeldCartController::hold
 * @see app/Http/Controllers/Pos/HeldCartController.php:32
 * @route '/pos/cashier/hold'
 */
        holdForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: hold.url(options),
            method: 'post',
        })
    
    hold.form = holdForm
const cashier = {
    index: Object.assign(index, index),
lookup: Object.assign(lookup, lookup),
calculateCart: Object.assign(calculateCart, calculateCart),
voucher: Object.assign(voucher, voucher),
checkPromo: Object.assign(checkPromo, checkPromo),
checkout: Object.assign(checkout, checkout),
hold: Object.assign(hold, hold),
held: Object.assign(held, held),
}

export default cashier