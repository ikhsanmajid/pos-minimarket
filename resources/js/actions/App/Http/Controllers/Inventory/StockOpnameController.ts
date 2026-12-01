import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/inventory/stock-opnames',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::index
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:28
 * @route '/pos/inventory/stock-opnames'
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
* @see \App\Http\Controllers\Inventory\StockOpnameController::store
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:143
 * @route '/pos/inventory/stock-opnames'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/inventory/stock-opnames',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::store
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:143
 * @route '/pos/inventory/stock-opnames'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::store
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:143
 * @route '/pos/inventory/stock-opnames'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::store
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:143
 * @route '/pos/inventory/stock-opnames'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::store
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:143
 * @route '/pos/inventory/stock-opnames'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
export const show = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pos/inventory/stock-opnames/{stockOpname}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
show.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
show.get = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
show.head = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
    const showForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
        showForm.get = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::show
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:156
 * @route '/pos/inventory/stock-opnames/{stockOpname}'
 */
        showForm.head = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::updateCounts
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
export const updateCounts = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateCounts.url(args, options),
    method: 'patch',
})

updateCounts.definition = {
    methods: ["patch"],
    url: '/pos/inventory/stock-opnames/{stockOpname}/counts',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::updateCounts
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
updateCounts.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return updateCounts.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::updateCounts
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
updateCounts.patch = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateCounts.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::updateCounts
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
    const updateCountsForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateCounts.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::updateCounts
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:243
 * @route '/pos/inventory/stock-opnames/{stockOpname}/counts'
 */
        updateCountsForm.patch = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateCounts.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateCounts.form = updateCountsForm
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
export const lookupBarcode = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lookupBarcode.url(args, options),
    method: 'get',
})

lookupBarcode.definition = {
    methods: ["get","head"],
    url: '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
lookupBarcode.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return lookupBarcode.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
lookupBarcode.get = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lookupBarcode.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
lookupBarcode.head = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: lookupBarcode.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
    const lookupBarcodeForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: lookupBarcode.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
        lookupBarcodeForm.get = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: lookupBarcode.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::lookupBarcode
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:256
 * @route '/pos/inventory/stock-opnames/{stockOpname}/lookup-barcode'
 */
        lookupBarcodeForm.head = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: lookupBarcode.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    lookupBarcode.form = lookupBarcodeForm
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::finalize
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:284
 * @route '/pos/inventory/stock-opnames/{stockOpname}/finalize'
 */
export const finalize = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: finalize.url(args, options),
    method: 'post',
})

finalize.definition = {
    methods: ["post"],
    url: '/pos/inventory/stock-opnames/{stockOpname}/finalize',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::finalize
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:284
 * @route '/pos/inventory/stock-opnames/{stockOpname}/finalize'
 */
finalize.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return finalize.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::finalize
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:284
 * @route '/pos/inventory/stock-opnames/{stockOpname}/finalize'
 */
finalize.post = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: finalize.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::finalize
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:284
 * @route '/pos/inventory/stock-opnames/{stockOpname}/finalize'
 */
    const finalizeForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: finalize.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::finalize
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:284
 * @route '/pos/inventory/stock-opnames/{stockOpname}/finalize'
 */
        finalizeForm.post = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: finalize.url(args, options),
            method: 'post',
        })
    
    finalize.form = finalizeForm
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::cancel
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:297
 * @route '/pos/inventory/stock-opnames/{stockOpname}/cancel'
 */
export const cancel = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/pos/inventory/stock-opnames/{stockOpname}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::cancel
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:297
 * @route '/pos/inventory/stock-opnames/{stockOpname}/cancel'
 */
cancel.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return cancel.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::cancel
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:297
 * @route '/pos/inventory/stock-opnames/{stockOpname}/cancel'
 */
cancel.post = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::cancel
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:297
 * @route '/pos/inventory/stock-opnames/{stockOpname}/cancel'
 */
    const cancelForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancel.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::cancel
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:297
 * @route '/pos/inventory/stock-opnames/{stockOpname}/cancel'
 */
        cancelForm.post = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancel.url(args, options),
            method: 'post',
        })
    
    cancel.form = cancelForm
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
export const downloadPdf = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadPdf.url(args, options),
    method: 'get',
})

downloadPdf.definition = {
    methods: ["get","head"],
    url: '/pos/inventory/stock-opnames/{stockOpname}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
downloadPdf.url = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return downloadPdf.definition.url
            .replace('{stockOpname}', parsedArgs.stockOpname.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
downloadPdf.get = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadPdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
downloadPdf.head = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadPdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
    const downloadPdfForm = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: downloadPdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
        downloadPdfForm.get = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadPdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventory\StockOpnameController::downloadPdf
 * @see app/Http/Controllers/Inventory/StockOpnameController.php:315
 * @route '/pos/inventory/stock-opnames/{stockOpname}/pdf'
 */
        downloadPdfForm.head = (args: { stockOpname: number | { id: number } } | [stockOpname: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadPdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    downloadPdf.form = downloadPdfForm
const StockOpnameController = { index, store, show, updateCounts, lookupBarcode, finalize, cancel, downloadPdf }

export default StockOpnameController