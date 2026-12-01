import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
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
* @see \App\Http\Controllers\Pos\PosController::validateVoucher
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
export const validateVoucher = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validateVoucher.url(options),
    method: 'post',
})

validateVoucher.definition = {
    methods: ["post"],
    url: '/pos/cashier/voucher/validate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::validateVoucher
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
validateVoucher.url = (options?: RouteQueryOptions) => {
    return validateVoucher.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::validateVoucher
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
validateVoucher.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validateVoucher.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::validateVoucher
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
    const validateVoucherForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: validateVoucher.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::validateVoucher
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
        validateVoucherForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: validateVoucher.url(options),
            method: 'post',
        })
    
    validateVoucher.form = validateVoucherForm
/**
* @see \App\Http\Controllers\Pos\PosController::reserveVoucher
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
export const reserveVoucher = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reserveVoucher.url(options),
    method: 'post',
})

reserveVoucher.definition = {
    methods: ["post"],
    url: '/pos/cashier/voucher/reserve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::reserveVoucher
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
reserveVoucher.url = (options?: RouteQueryOptions) => {
    return reserveVoucher.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::reserveVoucher
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
reserveVoucher.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reserveVoucher.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::reserveVoucher
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
    const reserveVoucherForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reserveVoucher.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::reserveVoucher
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
        reserveVoucherForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reserveVoucher.url(options),
            method: 'post',
        })
    
    reserveVoucher.form = reserveVoucherForm
/**
* @see \App\Http\Controllers\Pos\PosController::releaseVoucher
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
export const releaseVoucher = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: releaseVoucher.url(options),
    method: 'post',
})

releaseVoucher.definition = {
    methods: ["post"],
    url: '/pos/cashier/voucher/release',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::releaseVoucher
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
releaseVoucher.url = (options?: RouteQueryOptions) => {
    return releaseVoucher.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::releaseVoucher
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
releaseVoucher.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: releaseVoucher.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::releaseVoucher
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
    const releaseVoucherForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: releaseVoucher.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::releaseVoucher
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
        releaseVoucherForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: releaseVoucher.url(options),
            method: 'post',
        })
    
    releaseVoucher.form = releaseVoucherForm
/**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
export const checkProductPromo = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkProductPromo.url(options),
    method: 'get',
})

checkProductPromo.definition = {
    methods: ["get","head"],
    url: '/pos/cashier/check-promo',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
checkProductPromo.url = (options?: RouteQueryOptions) => {
    return checkProductPromo.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
checkProductPromo.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkProductPromo.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
checkProductPromo.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: checkProductPromo.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
    const checkProductPromoForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: checkProductPromo.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
        checkProductPromoForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: checkProductPromo.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\PosController::checkProductPromo
 * @see app/Http/Controllers/Pos/PosController.php:151
 * @route '/pos/cashier/check-promo'
 */
        checkProductPromoForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: checkProductPromo.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    checkProductPromo.form = checkProductPromoForm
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
const PosController = { index, lookup, calculateCart, validateVoucher, reserveVoucher, releaseVoucher, checkProductPromo, checkout }

export default PosController