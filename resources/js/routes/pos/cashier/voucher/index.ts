import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Pos\PosController::validate
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
export const validate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validate.url(options),
    method: 'post',
})

validate.definition = {
    methods: ["post"],
    url: '/pos/cashier/voucher/validate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::validate
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
validate.url = (options?: RouteQueryOptions) => {
    return validate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::validate
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
validate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validate.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::validate
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
    const validateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: validate.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::validate
 * @see app/Http/Controllers/Pos/PosController.php:322
 * @route '/pos/cashier/voucher/validate'
 */
        validateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: validate.url(options),
            method: 'post',
        })
    
    validate.form = validateForm
/**
* @see \App\Http\Controllers\Pos\PosController::reserve
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
export const reserve = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reserve.url(options),
    method: 'post',
})

reserve.definition = {
    methods: ["post"],
    url: '/pos/cashier/voucher/reserve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::reserve
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
reserve.url = (options?: RouteQueryOptions) => {
    return reserve.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::reserve
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
reserve.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reserve.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::reserve
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
    const reserveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reserve.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::reserve
 * @see app/Http/Controllers/Pos/PosController.php:371
 * @route '/pos/cashier/voucher/reserve'
 */
        reserveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reserve.url(options),
            method: 'post',
        })
    
    reserve.form = reserveForm
/**
* @see \App\Http\Controllers\Pos\PosController::release
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
export const release = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: release.url(options),
    method: 'post',
})

release.definition = {
    methods: ["post"],
    url: '/pos/cashier/voucher/release',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\PosController::release
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
release.url = (options?: RouteQueryOptions) => {
    return release.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\PosController::release
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
release.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: release.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\PosController::release
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
    const releaseForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: release.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\PosController::release
 * @see app/Http/Controllers/Pos/PosController.php:471
 * @route '/pos/cashier/voucher/release'
 */
        releaseForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: release.url(options),
            method: 'post',
        })
    
    release.form = releaseForm
const voucher = {
    validate: Object.assign(validate, validate),
reserve: Object.assign(reserve, reserve),
release: Object.assign(release, release),
}

export default voucher