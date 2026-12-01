import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::update
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
export const update = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/pos/inventory/stock-opnames/{stockOpname}/counts',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::update
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
update.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stockOpname: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { stockOpname: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    stockOpname: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stockOpname: typeof args.stockOpname === 'object'
                ? args.stockOpname.id
                : args.stockOpname,
                }

    return update.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::update
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
update.patch = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::update
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
    const updateForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::update
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
        updateForm.patch = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const counts = {
    update: Object.assign(update, update),
}

export default counts