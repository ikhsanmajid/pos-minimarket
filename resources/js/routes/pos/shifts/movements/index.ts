import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::store
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
export const store = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/shifts/{cashierShift}/movements',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::store
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
store.url = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cashierShift: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cashierShift: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cashierShift: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cashierShift: typeof args.cashierShift === 'object'
                ? args.cashierShift.id
                : args.cashierShift,
                }

    return store.definition.url
            .replace('{cashierShift}', parsedArgs.cashierShift.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::store
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
store.post = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::store
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
    const storeForm = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::store
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
        storeForm.post = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const movements = {
    store: Object.assign(store, store),
}

export default movements