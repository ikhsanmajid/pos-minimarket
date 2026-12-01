import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
export const downloadPdf = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadPdf.url(args, options),
    method: 'get',
})

downloadPdf.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
downloadPdf.url = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                    receipt: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                                receipt: typeof args.receipt === 'object'
                ? args.receipt.id
                : args.receipt,
                }

    return downloadPdf.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace('{receipt}', parsedArgs.receipt.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
downloadPdf.get = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadPdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
downloadPdf.head = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadPdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
    const downloadPdfForm = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: downloadPdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
        downloadPdfForm.get = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadPdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::downloadPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
        downloadPdfForm.head = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadPdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    downloadPdf.form = downloadPdfForm
/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::store
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
export const store = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/receive',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::store
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
store.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return store.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::store
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
store.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::store
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
    const storeForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::store
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
        storeForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const GoodsReceiptController = { downloadPdf, store }

export default GoodsReceiptController