module.exports=[(()=>{"use strict";return["[project]/src/components/cart/CartDrawer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartDrawer",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/LuxuryImage.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
function CartDrawer() {
    const { cart, cartCount, cartSubtotal, isCartDrawerOpen, setCartDrawerOpen, updateCartQuantity, removeFromCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    if (!isCartDrawerOpen) return null;
    const freeShippingThreshold = 3000;
    const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Shopping Bag",
        className: "fixed inset-0 z-50 flex justify-end bg-[#3B2117]/55 backdrop-blur-xs",
        onClick: ()=>setCartDrawerOpen(false),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: "w-full max-w-md bg-[#FFF8F1] h-full flex flex-col border-l border-[#EAD8C6] shadow-2xl",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-6 py-5 border-b border-[#EAD8C6] flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-serif text-2xl font-semibold text-[#3B2117]",
                                    children: [
                                        "Shopping Bag (",
                                        cartCount,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-[#7A5B4C] mt-0.5",
                                    children: remainingForFreeShipping === 0 ? 'Qualifies for Free Delivery across Pakistan' : `Add ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPkr"])(remainingForFreeShipping)} more for Free Delivery across Pakistan`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setCartDrawerOpen(false),
                            "aria-label": "Close shopping bag",
                            className: "w-10 h-10 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] transition-colors cursor-pointer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto px-6 py-5",
                    children: cart.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-full flex flex-col items-center justify-center text-center py-12 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-14 h-14 rounded-full bg-[#F1DFD0] flex items-center justify-center text-[#5A2E1B]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                    className: "w-6 h-6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 64,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 63,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-serif text-xl font-semibold text-[#3B2117]",
                                        children: "Your shopping bag is empty"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 67,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[#7A5B4C] max-w-xs",
                                        children: "Explore our pearl jhumkas, necklaces, bangles, and bridal sets."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 66,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/shop",
                                onClick: ()=>setCartDrawerOpen(false),
                                className: "px-6 py-2.5 text-sm font-medium bg-[#5A2E1B] text-[#FFF8F1] rounded-full hover:bg-[#3B2117] transition-colors",
                                children: "Explore Collection"
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 74,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                        lineNumber: 62,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "divide-y divide-[#EFE3D6]",
                        children: cart.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "py-4 flex gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/product/${item.product.slug}`,
                                        onClick: ()=>setCartDrawerOpen(false),
                                        className: "w-20 h-20 rounded-xl overflow-hidden bg-[#F7EBDD] border border-[#EAD8C6] shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LuxuryImage"], {
                                            src: item.product.image,
                                            alt: item.product.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 94,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 89,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0 flex flex-col justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/product/${item.product.slug}`,
                                                                onClick: ()=>setCartDrawerOpen(false),
                                                                className: "font-serif text-base font-semibold text-[#3B2117] hover:text-[#5A2E1B] line-clamp-1",
                                                                children: item.product.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                lineNumber: 100,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-[#7A5B4C] mt-0.5",
                                                                children: [
                                                                    item.selectedPurity,
                                                                    " · ",
                                                                    item.selectedSize
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                lineNumber: 107,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                        lineNumber: 99,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>removeFromCart(item.product.id, item.selectedPurity, item.selectedSize),
                                                        "aria-label": `Remove ${item.product.name}`,
                                                        className: "text-[#8C6D5D] hover:text-[#B94A3E] p-1 cursor-pointer",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                            lineNumber: 119,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                        lineNumber: 111,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                lineNumber: 98,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between pt-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "inline-flex items-center border border-[#EAD8C6] bg-[#FFFDF9] rounded-full px-0.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>updateCartQuantity(item.product.id, item.selectedPurity, item.selectedSize, -1),
                                                                "aria-label": "Decrease quantity",
                                                                className: "w-7 h-7 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                                    className: "w-3 h-3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                    lineNumber: 138,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                lineNumber: 125,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "px-2.5 text-xs font-semibold text-[#3B2117] tabular-nums",
                                                                children: item.quantity
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                lineNumber: 140,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>updateCartQuantity(item.product.id, item.selectedPurity, item.selectedSize, 1),
                                                                "aria-label": "Increase quantity",
                                                                className: "w-7 h-7 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                    className: "w-3 h-3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                    lineNumber: 156,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                                lineNumber: 143,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                        lineNumber: 124,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-bold text-[#3B2117] tabular-nums",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPkr"])(item.product.pricePkr * item.quantity)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                        lineNumber: 160,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                lineNumber: 123,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 97,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, `${item.product.id}-${item.selectedPurity}-${item.selectedSize}`, true, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 85,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                        lineNumber: 83,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this),
                cart.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 bg-[#FDF3E7] border-t border-[#EAD8C6] space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#7A5B4C] font-medium",
                                    children: "Subtotal"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 175,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-lg font-bold text-[#3B2117] tabular-nums",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPkr"])(cartSubtotal)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 176,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 174,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/cart",
                                    onClick: ()=>setCartDrawerOpen(false),
                                    className: "h-11 inline-flex items-center justify-center text-sm font-semibold border border-[#EAD8C6] bg-[#FFFDF9] text-[#3B2117] hover:border-[#5A2E1B] rounded-xl transition-colors",
                                    children: "View Cart"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 182,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/checkout",
                                    onClick: ()=>setCartDrawerOpen(false),
                                    className: "h-11 inline-flex items-center justify-center gap-1.5 text-sm font-semibold bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] rounded-xl transition-colors",
                                    children: [
                                        "Checkout",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "w-4 h-4 text-[#D8B878]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 195,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 189,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 181,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                    lineNumber: 173,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/cart/CartDrawer.tsx",
            lineNumber: 33,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/cart/CartDrawer.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/Footer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ZarzaLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ZarzaLogo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StorefrontCmsContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StorefrontCmsContext.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function Footer() {
    const { notify } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const { homepageConfig, settings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StorefrontCmsContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStorefrontCms"])();
    const [whatsappOpen, setWhatsappOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [waMessage, setWaMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const conciergePhone = settings.general.phoneNumber || '+92 300 842 9104';
    const handleWaSubmit = (e)=>{
        e.preventDefault();
        if (!waMessage.trim()) return;
        notify(`Message sent to STARRY Concierge (${conciergePhone}). We will reply shortly.`);
        setWaMessage('');
        setWhatsappOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "bg-[#462214] text-[#FFF8F1] border-t border-[#3B2117]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-3 flex flex-col items-start lg:pr-6 lg:border-r lg:border-[#FFF8F1]/12 space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        "aria-label": "STARRY Women’s Jewelry",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ZarzaLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZarzaLogo"], {
                                            variant: "light",
                                            showTagline: true,
                                            size: "lg"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 33,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 32,
                                        columnNumber: 13
                                    }, this),
                                    homepageConfig.footerTagline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-[#F1DFD0]/75 leading-relaxed",
                                        children: homepageConfig.footerTagline
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 36,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-2 space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-sans text-sm font-semibold text-[#FFF8F1]",
                                        children: "Quick Links"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 44,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2 text-xs text-[#F1DFD0]/85",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "Home"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 47,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 46,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/shop",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "Shop All"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 52,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 51,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/about",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "About Us"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 57,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 56,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/contact",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "Contact"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 62,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 61,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-2 space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-sans text-sm font-semibold text-[#FFF8F1]",
                                        children: "Customer Care"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 71,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2 text-xs text-[#F1DFD0]/85",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/about",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "FAQs"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 74,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 73,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/order-confirmation",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "Shipping Policy"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 78,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/contact",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "Return Policy"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 84,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 83,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/about",
                                                    className: "hover:text-[#D8B878] transition-colors",
                                                    children: "Privacy Policy"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 89,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 88,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 72,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-2 space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-sans text-sm font-semibold text-[#FFF8F1]",
                                        children: "Connect With Us"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 text-[#FFF8F1]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>notify(`Follow us on Instagram (${settings.store.instagram}) for daily drops.`),
                                                "aria-label": "Instagram",
                                                className: "w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 24 24",
                                                    className: "w-4 h-4 fill-none stroke-current",
                                                    strokeWidth: "2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                            x: "2",
                                                            y: "2",
                                                            width: "20",
                                                            height: "20",
                                                            rx: "5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                                            lineNumber: 109,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "12",
                                                            cy: "12",
                                                            r: "4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                                            lineNumber: 110,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "17.5",
                                                            cy: "6.5",
                                                            r: "1",
                                                            fill: "currentColor",
                                                            stroke: "none"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                                            lineNumber: 111,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 108,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 100,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>notify(`Visit us on Facebook (${settings.store.facebook}).`),
                                                "aria-label": "Facebook",
                                                className: "w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 24 24",
                                                    className: "w-4 h-4 fill-current",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                                        lineNumber: 121,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 114,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>notify(`Watch styling reels on TikTok (${settings.store.tiktok}).`),
                                                "aria-label": "TikTok",
                                                className: "w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 24 24",
                                                    className: "w-4 h-4 fill-current",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                                        lineNumber: 131,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 130,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 124,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>notify('Subscribe to our lookbooks on YouTube.'),
                                                "aria-label": "YouTube",
                                                className: "w-8 h-8 rounded-full bg-[#FFF8F1]/10 hover:bg-[#D8B878] hover:text-[#3B2117] flex items-center justify-center transition-colors cursor-pointer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 24 24",
                                                    className: "w-4 h-4 fill-current",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 140,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 134,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 97,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-3 space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-sans text-sm font-semibold text-[#FFF8F1]",
                                        children: "We Accept"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-2",
                                        children: [
                                            settings.payment.cardGatewayEnabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-2.5 py-1 rounded bg-[#FFFFFF] text-[#1A1F71] text-[11px] font-extrabold tracking-tight shadow-xs",
                                                        children: "VISA"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                                        lineNumber: 153,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-2 py-1 rounded bg-[#FFFFFF] inline-flex items-center gap-0.5 shadow-xs",
                                                        "aria-label": "Mastercard",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-3.5 h-3.5 rounded-full bg-[#EB001B]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                                lineNumber: 157,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 opacity-90"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                                lineNumber: 158,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                                        lineNumber: 156,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 152,
                                                columnNumber: 17
                                            }, this),
                                            settings.payment.jazzCashEnabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-2.5 py-1 rounded bg-[#2B170E] border border-[#D8B878]/35 text-[#F2A900] text-[11px] font-bold",
                                                children: "JazzCash"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 163,
                                                columnNumber: 17
                                            }, this),
                                            settings.payment.easypaisaEnabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-2.5 py-1 rounded bg-[#2B170E] border border-[#2EB85C]/40 text-[#4ADE80] text-[11px] font-bold",
                                                children: "easypaisa"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 168,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 150,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-[#F1DFD0]/70",
                                        children: settings.payment.codEnabled ? 'Cash on Delivery Available Across Pakistan' : 'Nationwide Insured Delivery Across Pakistan'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 173,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Footer.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 pt-5 border-t border-[#FFF8F1]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F1DFD0]/75",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "© ",
                                    new Date().getFullYear(),
                                    " STARRY. ",
                                    homepageConfig.footerCopyrightText || 'All Rights Reserved.'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 183,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/admin",
                                        className: "text-[#D8B878] hover:text-[#FFF8F1] font-medium transition-colors",
                                        children: "Admin Portal"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: "text-[#F1DFD0]/30",
                                        children: "|"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: homepageConfig.footerOriginNote || 'Made with ♥ in Pakistan'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Footer.tsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Footer.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5",
                children: [
                    whatsappOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-72 bg-[#FFF8F1] text-[#3B2117] border border-[#E5CEB8] rounded-xl shadow-2xl overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#462214] text-[#FFF8F1] px-4 py-3 flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold",
                                                children: "STARRY Pakistan Concierge"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 202,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] text-[#D8B878]",
                                                children: [
                                                    "WhatsApp: ",
                                                    conciergePhone
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 203,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 201,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setWhatsappOpen(false),
                                        "aria-label": "Close WhatsApp concierge",
                                        className: "p-1 text-[#F1DFD0] hover:text-[#FFFFFF] cursor-pointer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 211,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 205,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleWaSubmit,
                                className: "p-3.5 space-y-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-[#7A5B4C]",
                                        children: "Need sizing help, bridal styling advice, or order updates? Send a quick message:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 215,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        rows: 2,
                                        value: waMessage,
                                        onChange: (e)=>setWaMessage(e.target.value),
                                        placeholder: "Hi STARRY, I'd like to ask about...",
                                        className: "w-full p-2 text-xs bg-[#FFFFFF] border border-[#E2CDB8] rounded-lg text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 218,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "w-full h-8 rounded-lg bg-[#25D366] hover:bg-[#1EB956] text-[#FFFFFF] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 229,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Send Concierge Message"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 230,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 225,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Footer.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Footer.tsx",
                        lineNumber: 199,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setWhatsappOpen((v)=>!v),
                        "aria-label": "Chat with STARRY on WhatsApp",
                        className: "w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-[#FFFFFF] shadow-[0_8px_20px_-4px_rgba(37,211,102,0.55)] flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                            className: "w-6 h-6 fill-current"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 242,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Footer.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Footer.tsx",
                lineNumber: 197,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Footer.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/Header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-ssr] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StorefrontCmsContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StorefrontCmsContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/LuxuryImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ZarzaLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ZarzaLogo.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
const MEGA_MENU_COLUMNS = [
    {
        title: 'Jewelry',
        href: '/category/jewelry',
        items: [
            {
                label: 'Earrings',
                href: '/category/earrings'
            },
            {
                label: 'Necklaces',
                href: '/category/necklaces'
            },
            {
                label: 'Rings',
                href: '/category/rings'
            },
            {
                label: 'Bracelets',
                href: '/category/bracelets'
            },
            {
                label: 'Bangles',
                href: '/category/bangles'
            },
            {
                label: 'More...',
                href: '/shop?category=jewelry'
            }
        ]
    },
    {
        title: 'Bridal & Sets',
        href: '/category/bridal-jewelry-sets',
        items: [
            {
                label: 'Bridal Jewelry Sets',
                href: '/category/bridal-jewelry-sets'
            },
            {
                label: 'Jewelry Sets',
                href: '/category/jewelry-sets'
            },
            {
                label: 'Nose Pins',
                href: '/category/nose-pins'
            },
            {
                label: 'Anklets',
                href: '/category/anklets'
            },
            {
                label: 'More...',
                href: '/categories'
            }
        ]
    },
    {
        title: 'Hair Jewelry & Brooches',
        href: '/category/hair-jewelry',
        items: [
            {
                label: 'Hair Jewelry',
                href: '/category/hair-jewelry'
            },
            {
                label: 'Brooches',
                href: '/category/brooches'
            },
            {
                label: 'Statement Necklaces',
                href: '/category/statement-necklaces'
            },
            {
                label: 'Bridal Necklaces',
                href: '/category/bridal-necklaces'
            },
            {
                label: 'More...',
                href: '/categories'
            }
        ]
    },
    {
        title: 'Rings & Bracelets',
        href: '/category/rings',
        items: [
            {
                label: 'Rings',
                href: '/category/rings'
            },
            {
                label: 'Bracelets',
                href: '/category/bracelets'
            },
            {
                label: 'Bangles',
                href: '/category/bangles'
            },
            {
                label: 'More...',
                href: '/categories'
            }
        ]
    }
];
function Header() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const { cartCount, wishlist, setCartDrawerOpen, user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const { hydrated, homepageConfig, activeStoreCategories, publishedProducts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StorefrontCmsContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStorefrontCms"])();
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [quickResults, setQuickResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showSuggestions, setShowSuggestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileSearchOpen, setMobileSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [openDropdown, setOpenDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const navRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const homeCategories = hydrated && activeStoreCategories.length > 0 ? activeStoreCategories.slice(0, 8) : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_CATEGORY_SLUGS"].map((slug)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"].find((c)=>c.slug === slug)).filter((c)=>Boolean(c));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleOutside = (e)=>{
            if (navRef.current && !navRef.current.contains(e.target)) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleOutside);
        return ()=>document.removeEventListener('mousedown', handleOutside);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setOpenDropdown(null);
        setMobileMenuOpen(false);
    }, [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const q = searchQuery.trim();
        if (!q) {
            setQuickResults([]);
            return;
        }
        const lower = q.toLowerCase();
        const cmsMatched = publishedProducts.filter((p)=>p.name.toLowerCase().includes(lower) || p.categoryLabel.toLowerCase().includes(lower) || p.shortDescription.toLowerCase().includes(lower));
        if (cmsMatched.length > 0) {
            setQuickResults(cmsMatched.slice(0, 5));
            return;
        }
        const controller = new AbortController();
        const timer = window.setTimeout(async ()=>{
            try {
                const res = await fetch(`/api/products?q=${encodeURIComponent(q)}&limit=5`, {
                    signal: controller.signal
                });
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data.products) && data.products.length > 0) {
                        setQuickResults(data.products.slice(0, 5));
                        return;
                    }
                }
            } catch  {
            // Fallback to local catalog search
            }
            setQuickResults(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PRODUCTS"].filter((p)=>p.name.toLowerCase().includes(lower) || p.categoryLabel.toLowerCase().includes(lower) || p.shortDescription.toLowerCase().includes(lower)).slice(0, 5));
        }, 150);
        return ()=>{
            controller.abort();
            window.clearTimeout(timer);
        };
    }, [
        searchQuery,
        publishedProducts
    ]);
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        const q = searchQuery.trim();
        setShowSuggestions(false);
        setMobileSearchOpen(false);
        setMobileMenuOpen(false);
        if (q) {
            router.push(`/shop?q=${encodeURIComponent(q)}`);
        } else {
            router.push('/shop');
        }
    };
    const isHome = pathname === '/';
    const announcementVisible = !hydrated || homepageConfig.announcementBarEnabled;
    const announcementText = homepageConfig.announcementBarText || 'Free Delivery All Over Pakistan on Orders Above Rs. 3000';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 w-full bg-[#FDF3E7]",
        children: [
            announcementVisible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#522716] text-[#FFF8F1] text-[11px] sm:text-xs",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "flex items-center gap-1.5 font-normal tracking-[0.01em] truncate",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                    className: "w-3 h-3 fill-[#D8B878] text-[#D8B878] shrink-0"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 190,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: announcementText
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 191,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 189,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden sm:flex items-center gap-3 text-[11.5px] text-[#F7ECE0] whitespace-nowrap shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/account",
                                    className: "hover:text-[#D8B878] transition-colors",
                                    children: "Track Order"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 195,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "text-[#F7ECE0]/45",
                                    children: "|"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 198,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/about",
                                    className: "hover:text-[#D8B878] transition-colors",
                                    children: "Help"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 199,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "text-[#F7ECE0]/45",
                                    children: "|"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 202,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/contact",
                                    className: "hover:text-[#D8B878] transition-colors",
                                    children: "Contact Us"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 203,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "text-[#F7ECE0]/45",
                                    children: "|"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 206,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/admin",
                                    className: "font-medium text-[#D8B878] hover:text-[#FFF8F1] transition-colors",
                                    children: "Admin"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 207,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 194,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 188,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 187,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative border-b border-[#EAD6C1]/80 bg-[#FDF3E7]/95 backdrop-blur-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: navRef,
                        className: "max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-[68px] md:h-[74px] xl:h-[78px] flex items-center justify-between gap-2 lg:gap-3 xl:gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setMobileMenuOpen((v)=>!v),
                                            "aria-label": mobileMenuOpen ? 'Close menu' : 'Open menu',
                                            "aria-expanded": mobileMenuOpen,
                                            className: "md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#422014] hover:bg-[#EED5B7]/60 transition-colors cursor-pointer",
                                            children: mobileMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 228,
                                                columnNumber: 35
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 228,
                                                columnNumber: 63
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 221,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/",
                                            "aria-label": "STARRY Women’s Jewelry Home",
                                            className: "py-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ZarzaLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZarzaLogo"], {
                                                variant: "dark",
                                                size: "sm"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 232,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 231,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 220,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    "aria-label": "Primary Navigation",
                                    className: "hidden md:flex flex-1 items-center justify-center gap-0.5 lg:gap-1 xl:gap-2.5 2xl:gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/",
                                            className: `px-3 lg:px-4 xl:px-5 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${isHome ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold' : 'text-[#462417] hover:bg-[#EED5B7]/60'}`,
                                            children: "Home"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 241,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setOpenDropdown((prev)=>prev === 'shop' ? null : 'shop'),
                                                    "aria-expanded": openDropdown === 'shop',
                                                    className: `inline-flex items-center gap-0.5 lg:gap-1 px-2.5 lg:px-3 xl:px-3.5 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${openDropdown === 'shop' || pathname === '/shop' ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold' : 'text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50'}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Shop All"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 266,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                            className: `w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#7A5B4C] transition-transform duration-150 ${openDropdown === 'shop' ? 'rotate-180' : ''}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 267,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 17
                                                }, this),
                                                openDropdown === 'shop' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute left-0 right-0 top-full bg-[#FFFDF9] border-t border-b border-[#EAD8C6] shadow-[0_24px_48px_-18px_rgba(59,33,23,0.22)] z-50",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "max-w-[1280px] mx-auto px-6 lg:px-10 py-7 grid grid-cols-12 gap-6 items-stretch",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "col-span-8 grid grid-cols-4 gap-6 pr-4",
                                                                children: [
                                                                    MEGA_MENU_COLUMNS.map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "space-y-3",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                    href: col.href,
                                                                                    onClick: ()=>setOpenDropdown(null),
                                                                                    className: "block text-[13.5px] font-bold text-[#3B2117] hover:text-[#5A2E1B] transition-colors",
                                                                                    children: col.title
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                                                    lineNumber: 281,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                    className: "space-y-2",
                                                                                    children: col.items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                                href: item.href,
                                                                                                onClick: ()=>setOpenDropdown(null),
                                                                                                className: "block text-[12.5px] text-[#6D4E3F] hover:text-[#3B2117] hover:translate-x-0.5 transition-all",
                                                                                                children: item.label
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                                lineNumber: 291,
                                                                                                columnNumber: 35
                                                                                            }, this)
                                                                                        }, `${col.title}-${item.label}`, false, {
                                                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                                                            lineNumber: 290,
                                                                                            columnNumber: 33
                                                                                        }, this))
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                                                    lineNumber: 288,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, col.title, true, {
                                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                                            lineNumber: 280,
                                                                            columnNumber: 27
                                                                        }, this)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "col-span-4 pt-3 border-t border-[#EFE3D6] flex items-center justify-between",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                href: "/shop",
                                                                                onClick: ()=>setOpenDropdown(null),
                                                                                className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A2E1B] hover:underline",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        children: "Browse All Products"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                                        lineNumber: 309,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                                        className: "w-3.5 h-3.5"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                                        lineNumber: 310,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 304,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                href: "/collections/bridal-atelier",
                                                                                onClick: ()=>setOpenDropdown(null),
                                                                                className: "text-xs font-medium text-[#7A5B4C] hover:text-[#5A2E1B]",
                                                                                children: "Bridal Atelier →"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 312,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 303,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                lineNumber: 278,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "col-span-4 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7E8D7] via-[#F2DEC6] to-[#E9CEAD] border border-[#E5CEB3] p-5 flex items-center justify-between gap-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-28 h-28 rounded-xl overflow-hidden bg-[#FFF8F1] border border-[#E5CEB3] shrink-0 shadow-sm",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LuxuryImage"], {
                                                                            src: "/images/gold_bangles_stack_1796227152887.jpg",
                                                                            alt: "Festive Gold & Pearl Sale"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                                            lineNumber: 325,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 324,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1 min-w-0 space-y-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs font-semibold uppercase tracking-wider text-[#6D4E3F]",
                                                                                children: "Festive Edit"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 331,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "font-serif text-xl lg:text-2xl font-bold text-[#3B2117] leading-tight",
                                                                                children: [
                                                                                    "Up to ",
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "block text-2xl lg:text-3xl",
                                                                                        children: "50% OFF"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                                        lineNumber: 335,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 334,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                href: "/shop?discount=discounted",
                                                                                onClick: ()=>setOpenDropdown(null),
                                                                                className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5A2E1B] hover:bg-[#3B2117] text-[#FFF8F1] text-xs font-semibold transition-colors whitespace-nowrap",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        children: "Shop Now"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                                        lineNumber: 342,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                                        className: "w-3.5 h-3.5"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                                        lineNumber: 343,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 337,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 330,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                lineNumber: 323,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 253,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setOpenDropdown((prev)=>prev === 'categories' ? null : 'categories'),
                                                    "aria-expanded": openDropdown === 'categories',
                                                    className: `inline-flex items-center gap-0.5 lg:gap-1 px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${pathname.startsWith('/category') || pathname === '/categories' ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold' : 'text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50'}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Categories"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 366,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                            className: `w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#7A5B4C] transition-transform duration-150 ${openDropdown === 'categories' ? 'rotate-180' : ''}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 367,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 354,
                                                    columnNumber: 17
                                                }, this),
                                                openDropdown === 'categories' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute left-0 top-full mt-2 w-64 bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl shadow-xl py-2.5 z-50",
                                                    children: [
                                                        homeCategories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/category/${cat.slug}`,
                                                                onClick: ()=>setOpenDropdown(null),
                                                                className: "flex items-center justify-between px-4 py-2 text-[13px] text-[#3B2117] hover:bg-[#F1DFD0] hover:text-[#5A2E1B] transition-colors",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: cat.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 382,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                        className: "w-3.5 h-3.5 text-[#9B7F71]"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 383,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, cat.slug, true, {
                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                lineNumber: 376,
                                                                columnNumber: 23
                                                            }, this)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "my-1.5 border-t border-[#EFE3D6]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 386,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/categories",
                                                            onClick: ()=>setOpenDropdown(null),
                                                            className: "block px-4 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0]",
                                                            children: "View All Categories →"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 387,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 374,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 353,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?filter=new",
                                            className: "px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50 whitespace-nowrap shrink-0 transition-colors",
                                            children: "New Arrivals"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 398,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/featured-products",
                                            className: `px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${pathname.startsWith('/featured-products') ? 'bg-[#EED5B7] text-[#3E1F13] font-semibold' : 'text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50'}`,
                                            children: "Featured"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 405,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?sort=best-selling",
                                            className: "px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50 whitespace-nowrap shrink-0 transition-colors",
                                            children: "Best Sellers"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 416,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?discount=discounted",
                                            className: "px-2 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-[11.5px] lg:text-[12.5px] xl:text-[13.5px] font-medium text-[#462417] hover:text-[#5A2E1B] hover:bg-[#EED5B7]/50 whitespace-nowrap shrink-0 transition-colors",
                                            children: "Sale"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 423,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 237,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 sm:gap-2.5 xl:gap-4 shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative hidden min-[960px]:block w-[155px] lg:w-[178px] xl:w-[235px]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                    onSubmit: handleSearchSubmit,
                                                    className: "relative flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            id: "starry-desktop-search",
                                                            type: "text",
                                                            value: searchQuery,
                                                            onChange: (e)=>{
                                                                setSearchQuery(e.target.value);
                                                                setShowSuggestions(true);
                                                            },
                                                            onFocus: ()=>setShowSuggestions(true),
                                                            onBlur: ()=>window.setTimeout(()=>setShowSuggestions(false), 180),
                                                            placeholder: "Search for products...",
                                                            "aria-label": "Search STARRY products",
                                                            className: "w-full h-[36px] xl:h-[42px] pl-3.5 xl:pl-5 pr-8 xl:pr-10 text-xs xl:text-[13px] bg-[#FCF7F0] border border-[#DFC7AE] rounded-full text-[#3E1F13] placeholder:text-[#8E7161] focus:border-[#5A2E1B] focus:outline-none transition-colors"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 436,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "submit",
                                                            "aria-label": "Submit search",
                                                            className: "absolute right-2.5 xl:right-3.5 text-[#8E7161] hover:text-[#5A2E1B] cursor-pointer",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                                className: "w-[15px] h-[15px] xl:w-[18px] xl:h-[18px] stroke-[1.6]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                lineNumber: 455,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                            lineNumber: 450,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 435,
                                                    columnNumber: 17
                                                }, this),
                                                showSuggestions && quickResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute right-0 top-full mt-2 w-80 bg-[#FFFFFF] border border-[#E5D0BC] rounded-xl shadow-xl z-50 overflow-hidden",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "divide-y divide-[#F1DFD0]",
                                                        children: quickResults.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/product/${item.slug}`,
                                                                onClick: ()=>setShowSuggestions(false),
                                                                className: "flex items-center gap-3 p-2.5 hover:bg-[#FFF8F1] transition-colors",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-11 h-11 rounded-lg overflow-hidden bg-[#F1DFD0] shrink-0",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LuxuryImage"], {
                                                                            src: item.image,
                                                                            alt: item.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Header.tsx",
                                                                            lineNumber: 470,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 469,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "min-w-0 flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs font-semibold text-[#3B2117] truncate",
                                                                                children: item.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 473,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-[11px] text-[#7A5B4C] tabular-nums",
                                                                                children: [
                                                                                    item.categoryLabel,
                                                                                    " · ",
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPkr"])(item.pricePkr)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                                lineNumber: 476,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 472,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                        className: "w-3.5 h-3.5 text-[#7A5B4C] shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                                        lineNumber: 480,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, item.id, true, {
                                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                                lineNumber: 463,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Header.tsx",
                                                        lineNumber: 461,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 460,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 434,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setMobileSearchOpen((v)=>!v),
                                            "aria-label": "Search products",
                                            className: "min-[960px]:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#462417] hover:bg-[#EED5B7]/60 transition-colors cursor-pointer",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                className: "w-[19px] h-[19px] stroke-[1.6]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 495,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 489,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/wishlist",
                                            "aria-label": `Wishlist (${wishlist.length} items)`,
                                            className: "relative inline-flex items-center justify-center p-1 rounded-full text-[#462417] hover:text-[#5A2E1B] transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    className: "w-[19px] h-[19px] xl:w-[22px] xl:h-[22px] stroke-[1.5]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 504,
                                                    columnNumber: 17
                                                }, this),
                                                wishlist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#522716] text-[#FFF8F1] text-[10px] font-semibold flex items-center justify-center tabular-nums",
                                                    children: wishlist.length
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 506,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 499,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/account",
                                            "aria-label": user ? `My Account (${user.name})` : 'My Account',
                                            className: "inline-flex items-center justify-center p-1 rounded-full text-[#462417] hover:text-[#5A2E1B] transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                className: "w-[19px] h-[19px] xl:w-[22px] xl:h-[22px] stroke-[1.5]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 518,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 513,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setCartDrawerOpen(true),
                                            "aria-label": `Shopping cart (${cartCount} items)`,
                                            className: "relative inline-flex items-center justify-center p-1 rounded-full text-[#462417] hover:text-[#5A2E1B] transition-colors cursor-pointer mr-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                                    className: "w-[19px] h-[19px] xl:w-[22px] xl:h-[22px] stroke-[1.5]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 528,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -top-2 -right-2 min-w-[19px] h-[19px] px-1 rounded-full bg-[#522716] text-[#FFF8F1] text-[10.5px] font-semibold flex items-center justify-center tabular-nums",
                                                    children: cartCount
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 529,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 522,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 432,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    mobileSearchOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-[960px]:hidden border-t border-[#EAD9C7] bg-[#F1DFD0]/70 px-4 py-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: handleSearchSubmit,
                            className: "max-w-lg mx-auto flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "w-4 h-4 text-[#7A5B4C] absolute left-3.5 top-1/2 -translate-y-1/2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 542,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "search",
                                            value: searchQuery,
                                            onChange: (e)=>setSearchQuery(e.target.value),
                                            placeholder: "Search women’s jewelry...",
                                            autoFocus: true,
                                            className: "w-full h-10 pl-10 pr-4 text-sm bg-[#FFFFFF] border border-[#E2CDB8] rounded-full text-[#3B2117]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 543,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 541,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "h-10 px-4 text-xs font-semibold bg-[#5A2E1B] text-[#FFF8F1] rounded-full whitespace-nowrap shrink-0",
                                    children: "Find"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 552,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 540,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 539,
                        columnNumber: 11
                    }, this),
                    mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "md:hidden border-t border-[#EAD9C7] bg-[#FFF8F1] max-h-[82vh] overflow-y-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-4 py-4 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleSearchSubmit,
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                    className: "w-4 h-4 text-[#7A5B4C] absolute left-3.5 top-1/2 -translate-y-1/2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 568,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "search",
                                                    value: searchQuery,
                                                    onChange: (e)=>setSearchQuery(e.target.value),
                                                    placeholder: "Search for products...",
                                                    className: "w-full h-10 pl-10 pr-4 text-sm bg-[#FFFFFF] border border-[#E2CDB8] rounded-full text-[#3B2117]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 569,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 567,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            className: "h-10 px-4 text-xs font-semibold bg-[#5A2E1B] text-[#FFF8F1] rounded-full",
                                            children: "Search"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 577,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 566,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "flex flex-col divide-y divide-[#EAD9C7]/60 text-sm font-medium text-[#3B2117]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Home"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 591,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 592,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 586,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Shop All"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 599,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 600,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 594,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?filter=new",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "New Arrivals"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 607,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 608,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 602,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/featured-products",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Featured"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 615,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 616,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 610,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?sort=best-selling",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Best Sellers"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 623,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 624,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 618,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?discount=discounted",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Sale"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 631,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 632,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 626,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/account",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "My Account"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 639,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 640,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 634,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/cart",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between hover:text-[#5A2E1B]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "Shopping Cart (",
                                                        cartCount,
                                                        ")"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 647,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#7A5B4C]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 648,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 642,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/admin",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "py-3 flex items-center justify-between text-[#5A2E1B] font-semibold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Admin Dashboard"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 655,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "w-4 h-4 text-[#5A2E1B]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 656,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 650,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 585,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] font-semibold uppercase tracking-wider text-[#7A5B4C] mb-2",
                                            children: "Categories"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 661,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 gap-2",
                                            children: homeCategories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/category/${cat.slug}`,
                                                    onClick: ()=>setMobileMenuOpen(false),
                                                    className: "px-3 py-2 text-xs font-medium bg-[#F1DFD0]/75 text-[#3B2117] rounded-lg hover:bg-[#F1DFD0]",
                                                    children: cat.name
                                                }, cat.slug, false, {
                                                    fileName: "[project]/src/components/layout/Header.tsx",
                                                    lineNumber: 666,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 664,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 660,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 565,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 564,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 184,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/Layout.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Layout",
    ()=>Layout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/Header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/Footer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$CartDrawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cart/CartDrawer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2f$QuickViewModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/product/QuickViewModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
function Layout({ children }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const isAdminRoute = pathname.startsWith('/admin');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        window.scrollTo({
            top: 0,
            behavior: 'auto'
        });
    }, [
        pathname
    ]);
    if (isAdminRoute) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/layout/Layout.tsx",
            lineNumber: 22,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col bg-[#FFF8F1] text-[#3B2117]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                fileName: "[project]/src/components/layout/Layout.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Layout.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/src/components/layout/Layout.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$CartDrawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartDrawer"], {}, void 0, false, {
                fileName: "[project]/src/components/layout/Layout.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2f$QuickViewModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QuickViewModal"], {}, void 0, false, {
                fileName: "[project]/src/components/layout/Layout.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            toasts.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-live": "polite",
                className: "fixed bottom-20 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none",
                children: toasts.map((toast)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-auto flex items-center gap-2.5 px-4 py-3 bg-[#462214] text-[#FFF8F1] text-xs font-medium rounded-xl shadow-lg border border-[#D8B878]/40",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                className: "w-4 h-4 text-[#D8B878] shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Layout.tsx",
                                lineNumber: 44,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: toast.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Layout.tsx",
                                lineNumber: 45,
                                columnNumber: 15
                            }, this)
                        ]
                    }, toast.id, true, {
                        fileName: "[project]/src/components/layout/Layout.tsx",
                        lineNumber: 40,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Layout.tsx",
                lineNumber: 35,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Layout.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/product/QuickViewModal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QuickViewModal",
    ()=>QuickViewModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/LuxuryImage.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function QuickViewModal() {
    const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const [selectedPurity, setSelectedPurity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [selectedSize, setSelectedSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (quickViewProduct) {
            setSelectedPurity(quickViewProduct.purityOptions[0] ?? '22K Yellow Gold');
            setSelectedSize(quickViewProduct.sizeOptions[0] ?? 'Standard');
        }
    }, [
        quickViewProduct
    ]);
    if (!quickViewProduct) return null;
    const wishlisted = isWishlisted(quickViewProduct.id);
    const discount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDiscountPercent"])(quickViewProduct.pricePkr, quickViewProduct.oldPricePkr);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Quick view: ${quickViewProduct.name}`,
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171411]/60 backdrop-blur-xs",
        onClick: ()=>setQuickViewProduct(null),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full max-w-3xl bg-[#FFF8F1] border border-[#EAD8C6] rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>setQuickViewProduct(null),
                    "aria-label": "Close quick view",
                    className: "absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#FFFFFF]/90 text-[#3B2117] hover:bg-[#5A2E1B] hover:text-[#FFF8F1] flex items-center justify-center transition-colors cursor-pointer",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/product/QuickViewModal.tsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "aspect-[4/3] md:aspect-auto md:h-full bg-[#F1DFD0]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LuxuryImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LuxuryImage"], {
                        src: quickViewProduct.image,
                        alt: quickViewProduct.name,
                        objectPosition: quickViewProduct.imagePosition ?? 'center center'
                    }, void 0, false, {
                        fileName: "[project]/src/components/product/QuickViewModal.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 sm:p-8 flex flex-col justify-between gap-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 text-xs text-[#7A5B4C]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: quickViewProduct.categoryLabel
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 66,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            children: "·"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1 text-[#3B2117] font-medium tabular-nums",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                    className: "w-3.5 h-3.5 fill-[#D8B878] text-[#D8B878]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                                    lineNumber: 69,
                                                    columnNumber: 17
                                                }, this),
                                                quickViewProduct.rating.toFixed(1),
                                                " (",
                                                quickViewProduct.reviewCount,
                                                " reviews)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 68,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-serif text-2xl sm:text-3xl font-semibold text-[#3B2117] leading-tight",
                                    children: quickViewProduct.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-baseline gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xl font-bold text-[#3B2117] tabular-nums",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPkr"])(quickViewProduct.pricePkr)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 79,
                                            columnNumber: 15
                                        }, this),
                                        quickViewProduct.oldPricePkr && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-[#8C6D5D] line-through tabular-nums",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPkr"])(quickViewProduct.oldPricePkr)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 83,
                                            columnNumber: 17
                                        }, this),
                                        discount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-2 py-0.5 rounded bg-[#D96B52] text-[#FFF8F1] text-xs font-semibold",
                                            children: [
                                                "-",
                                                discount,
                                                "%"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 88,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#7A5B4C] leading-relaxed",
                                    children: quickViewProduct.shortDescription
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5 pt-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-semibold text-[#3B2117]",
                                            children: "Finish & Variant"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 100,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-2",
                                            children: quickViewProduct.purityOptions.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setSelectedPurity(option),
                                                    className: `px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${selectedPurity === option ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]' : 'bg-[#FFFFFF] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'}`,
                                                    children: option
                                                }, option, false, {
                                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 103,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xs font-semibold text-[#3B2117]",
                                            children: "Size / Fit"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 123,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-2",
                                            children: quickViewProduct.sizeOptions.map((size)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setSelectedSize(size),
                                                    className: `px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${selectedSize === size ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]' : 'bg-[#FFFFFF] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'}`,
                                                    children: size
                                                }, size, false, {
                                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                                    lineNumber: 128,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 126,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 122,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3 pt-2 border-t border-[#EAD8C6]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                addToCart(quickViewProduct, {
                                                    purity: selectedPurity,
                                                    size: selectedSize
                                                });
                                                setQuickViewProduct(null);
                                            },
                                            className: "flex-1 h-11 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] rounded-full transition-colors cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                                    className: "w-4 h-4 text-[#D8B878]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 17
                                                }, this),
                                                "Add to Shopping Bag"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 147,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>toggleWishlist(quickViewProduct.id, quickViewProduct.name),
                                            "aria-label": "Toggle wishlist",
                                            className: `w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${wishlisted ? 'bg-[#5A2E1B] text-[#D8B878] border-[#5A2E1B]' : 'bg-[#FFFFFF] text-[#5A2E1B] border-[#EAD8C6] hover:border-[#5A2E1B]'}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                className: `w-4 h-4 ${wishlisted ? 'fill-current' : ''}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                                lineNumber: 172,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 162,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/product/${quickViewProduct.slug}`,
                                    onClick: ()=>setQuickViewProduct(null),
                                    className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#171411] hover:text-[#D97706] transition-colors",
                                    children: [
                                        "View Full Craftsmanship Details",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "w-3.5 h-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                            lineNumber: 182,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                                    lineNumber: 176,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/product/QuickViewModal.tsx",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/product/QuickViewModal.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/product/QuickViewModal.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/product/QuickViewModal.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/LuxuryImage.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LuxuryImage",
    ()=>LuxuryImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gem$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gem$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gem.js [app-ssr] (ecmascript) <export default as Gem>");
'use client';
;
;
;
function LuxuryImage({ src, alt, className = 'w-full h-full object-cover', objectPosition = 'center center', loading = 'lazy' }) {
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    if (failed || !src) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "img",
            "aria-label": alt,
            className: "w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F1DFD0] via-[#FFF8F1] to-[#EAD3BE] text-[#7A5B4C] p-6 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gem$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gem$3e$__["Gem"], {
                    className: "w-8 h-8 text-[#D8B878] mb-2 stroke-[1.5]"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/LuxuryImage.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-serif text-base text-[#3B2117] font-medium max-w-[20ch]",
                    children: alt
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/LuxuryImage.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/LuxuryImage.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: src,
        alt: alt,
        referrerPolicy: "no-referrer",
        onError: ()=>setFailed(true),
        style: {
            objectPosition
        },
        className: className,
        loading: loading
    }, void 0, false, {
        fileName: "[project]/src/components/ui/LuxuryImage.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/ZarzaLogo.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ZarzaLogo",
    ()=>ZarzaLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function ZarzaLogo({ variant = 'dark', showTagline = false, size = 'md' }) {
    const isLight = variant === 'light';
    const titleColor = isLight ? 'text-[#FFF8F1]' : 'text-[#3E1F13]';
    const sizeClass = size === 'lg' ? 'text-[34px] sm:text-[38px]' : size === 'sm' ? 'text-[27px] xl:text-[31px]' : 'text-[31px] sm:text-[34px]';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex flex-col items-center leading-none select-none shrink-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 56 26",
                "aria-hidden": "true",
                className: "w-8 xl:w-9 h-4 mb-0.5 text-[#D2A154]",
                fill: "currentColor",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 20.5L6.5 9.5L16.5 14.2L19.5 6.8L25 13L28 4.2L31 13L36.5 6.8L39.5 14.2L49.5 9.5L44 20.5C35 19.3 21 19.3 12 20.5Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12.5 22C21.5 20.9 34.5 20.9 43.5 22L42.8 24C34.2 22.9 21.8 22.9 13.2 24L12.5 22Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "6.2",
                        cy: "8.2",
                        r: "1.6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "19.5",
                        cy: "5.5",
                        r: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "28",
                        cy: "2.5",
                        r: "1.8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "36.5",
                        cy: "5.5",
                        r: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "49.8",
                        cy: "8.2",
                        r: "1.6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `font-serif ${sizeClass} font-semibold tracking-[0.06em] ${titleColor} -mt-0.5`,
                children: "STARRY"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            showTagline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[11px] font-normal text-[#F1DFD0]/85 mt-3 tracking-wide",
                children: "Shine Brighter. Always."
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
                lineNumber: 51,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/ZarzaLogo.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
}),"[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const StoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const CART_KEY = 'luxeora_cart_v1';
const WISHLIST_KEY = 'luxeora_wishlist_v1';
const ORDER_KEY = 'luxeora_last_order_v1';
function StoreProvider({ children }) {
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [wishlist, setWishlist] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [lastOrder, setLastOrderState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isCartDrawerOpen, setCartDrawerOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [quickViewProduct, setQuickViewProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [authLoading, setAuthLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [adminExists, setAdminExists] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const notify = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((text)=>{
        const id = Date.now() + Math.floor(Math.random() * 1000);
        setToasts((prev)=>[
                ...prev.slice(-2),
                {
                    id,
                    text
                }
            ]);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, []);
    const refreshAuth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        setAuthLoading(true);
        try {
            const res = await fetch('/api/auth/me', {
                cache: 'no-store'
            });
            if (res.ok) {
                const data = await res.json();
                setUser(data.user ?? null);
                setAdminExists(Boolean(data.adminExists));
                if (data.user) {
                    const wRes = await fetch('/api/wishlist', {
                        cache: 'no-store'
                    });
                    if (wRes.ok) {
                        const wData = await wRes.json();
                        if (Array.isArray(wData.productIds)) {
                            setWishlist(wData.productIds);
                        }
                    }
                }
            }
        } catch  {
        // Keep current state if network fails
        } finally{
            setAuthLoading(false);
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const savedCart = window.localStorage.getItem(CART_KEY);
            if (savedCart) {
                const savedItems = JSON.parse(savedCart);
                setCart(savedItems.filter((item)=>item?.product?.isActive !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(item?.product?.gender, item?.product?.category)));
            }
            const savedWishlist = window.localStorage.getItem(WISHLIST_KEY);
            if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
            const savedOrder = window.localStorage.getItem(ORDER_KEY);
            if (savedOrder) setLastOrderState(JSON.parse(savedOrder));
        } catch  {
        // Ignore storage errors
        }
        setHydrated(true);
        void refreshAuth();
    }, [
        refreshAuth
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        try {
            window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
        } catch  {
        // Ignore storage errors
        }
    }, [
        cart,
        hydrated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        try {
            window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
        } catch  {
        // Ignore storage errors
        }
    }, [
        wishlist,
        hydrated
    ]);
    const addToCart = (product, options)=>{
        const selectedPurity = options?.purity ?? product.purityOptions[0] ?? '22K Yellow Gold';
        const selectedSize = options?.size ?? product.sizeOptions[0] ?? 'Standard';
        const qty = options?.quantity ?? 1;
        const openDrawer = options?.openDrawer ?? true;
        setCart((prev)=>{
            const idx = prev.findIndex((item)=>(item.product.id === product.id || item.product.slug === product.slug) && item.selectedPurity === selectedPurity && item.selectedSize === selectedSize);
            if (idx > -1) {
                const next = [
                    ...prev
                ];
                next[idx] = {
                    ...next[idx],
                    quantity: next[idx].quantity + qty
                };
                return next;
            }
            return [
                ...prev,
                {
                    product,
                    quantity: qty,
                    selectedPurity,
                    selectedSize
                }
            ];
        });
        notify(`Added ${product.name} to your shopping bag.`);
        if (openDrawer) {
            setCartDrawerOpen(true);
        }
    };
    const updateCartQuantity = (productId, purity, size, delta)=>{
        setCart((prev)=>prev.map((item)=>{
                if (item.product.id === productId && item.selectedPurity === purity && item.selectedSize === size) {
                    return {
                        ...item,
                        quantity: item.quantity + delta
                    };
                }
                return item;
            }).filter((item)=>item.quantity > 0));
    };
    const removeFromCart = (productId, purity, size)=>{
        setCart((prev)=>prev.filter((item)=>!(item.product.id === productId && item.selectedPurity === purity && item.selectedSize === size)));
        notify('Item removed from your shopping bag.');
    };
    const clearCart = ()=>setCart([]);
    const toggleWishlist = (productId, productName)=>{
        const exists = wishlist.includes(productId);
        const next = exists ? wishlist.filter((id)=>id !== productId) : [
            ...wishlist,
            productId
        ];
        setWishlist(next);
        notify(exists ? `${productName ?? 'Piece'} removed from your wishlist.` : `${productName ?? 'Piece'} saved to your wishlist.`);
        if (user) {
            void fetch('/api/wishlist', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    productId
                })
            }).catch(()=>{
            // Ignore silent background sync failures
            });
        }
    };
    const isWishlisted = (productId)=>wishlist.includes(productId);
    const setLastOrder = (order)=>{
        setLastOrderState(order);
        try {
            window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
        } catch  {
        // Ignore storage errors
        }
    };
    const logout = async ()=>{
        await fetch('/api/auth/logout', {
            method: 'POST'
        });
        setUser(null);
        notify('You have signed out of your STARRY account.');
    };
    const cartCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>cart.reduce((sum, item)=>sum + item.quantity, 0), [
        cart
    ]);
    const cartSubtotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>cart.reduce((sum, item)=>sum + item.product.pricePkr * item.quantity, 0), [
        cart
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StoreContext.Provider, {
        value: {
            cart,
            wishlist,
            cartCount,
            cartSubtotal,
            isCartDrawerOpen,
            quickViewProduct,
            lastOrder,
            toasts,
            user,
            authLoading,
            adminExists,
            addToCart,
            updateCartQuantity,
            removeFromCart,
            clearCart,
            toggleWishlist,
            isWishlisted,
            setCartDrawerOpen,
            setQuickViewProduct,
            setLastOrder,
            notify,
            refreshAuth,
            setAuthUser: setUser,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/StoreContext.tsx",
        lineNumber: 255,
        columnNumber: 5
    }, this);
}
function useStore() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(StoreContext);
    if (!ctx) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return ctx;
}
}),"[project]/src/context/StorefrontCmsContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StorefrontCmsProvider",
    ()=>StorefrontCmsProvider,
    "useStorefrontCms",
    ()=>useStorefrontCms
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storefrontSync.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const StorefrontCmsContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function StorefrontCmsProvider({ children }) {
    const [snapshot, setSnapshot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDefaultCmsSnapshot"]);
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mongoProducts, setMongoProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [catalogLoading, setCatalogLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [catalogError, setCatalogError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mongoCategories, setMongoCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [mongoCollections, setMongoCollections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setSnapshot((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadCmsSnapshot"])());
        setHydrated(true);
        let active = true;
        const fetchJson = async (url, label)=>{
            const response = await fetch(url, {
                cache: 'no-store'
            });
            if (!response.ok) {
                throw new Error(`${label} request failed with HTTP ${response.status}.`);
            }
            return await response.json();
        };
        const loadProducts = async ()=>{
            const firstPage = await fetchJson('/api/products?limit=100&page=1&includeInactive=false', 'Product catalog');
            if (firstPage.source !== 'mongodb') {
                throw new Error('The live product catalog is not connected to MongoDB.');
            }
            const products = [
                ...firstPage.products
            ];
            for(let page = 2; page <= firstPage.totalPages; page += 1){
                const pageData = await fetchJson(`/api/products?limit=100&page=${page}&includeInactive=false`, 'Product catalog');
                if (pageData.source !== 'mongodb') {
                    throw new Error('The live product catalog is not connected to MongoDB.');
                }
                products.push(...pageData.products);
            }
            return products;
        };
        const refreshProducts = async ()=>{
            setCatalogLoading(true);
            try {
                const products = await loadProducts();
                if (active) {
                    setMongoProducts(products.filter((product)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(product.gender, product.category)));
                    setCatalogError(null);
                }
            } catch (error) {
                const message = error instanceof Error ? error.message : 'Could not load the live product catalog.';
                console.error('Failed to load the MongoDB product catalog.', error);
                if (active) {
                    setMongoProducts([]);
                    setCatalogError(message);
                }
                throw error;
            } finally{
                if (active) setCatalogLoading(false);
            }
        };
        void refreshProducts().catch(()=>undefined);
        void Promise.all([
            fetchJson('/api/categories', 'Category catalog'),
            fetchJson('/api/collections', 'Collection catalog')
        ]).then(([categoryData, collectionData])=>{
            if (!active) return;
            if (categoryData.source === 'mongodb') {
                setMongoCategories(categoryData.categories);
            } else {
                throw new Error('The live category catalog is not connected to MongoDB.');
            }
            if (collectionData.source === 'mongodb') {
                setMongoCollections(collectionData.collections.map((collection)=>({
                        id: collection.id,
                        name: collection.name,
                        slug: collection.slug,
                        subtitle: collection.subtitle,
                        description: collection.description,
                        image: collection.image,
                        productIds: collection.productIds,
                        displayOrder: collection.displayOrder,
                        isActive: collection.isActive,
                        featuredOnHome: collection.featuredOnHome
                    })));
            } else {
                throw new Error('The live collection catalog is not connected to MongoDB.');
            }
        }).catch((error)=>{
            console.error('Failed to load MongoDB categories or collections.', error);
        });
        const handleSync = (ev)=>{
            const customEv = ev;
            if (customEv.detail) {
                setSnapshot(customEv.detail);
            } else {
                setSnapshot((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadCmsSnapshot"])());
            }
            void refreshProducts().catch(()=>undefined);
        };
        const handleStorage = (ev)=>{
            if (ev.key === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CMS_STORAGE_KEY"]) {
                setSnapshot((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadCmsSnapshot"])());
                void refreshProducts().catch(()=>undefined);
            }
        };
        window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CMS_SYNC_EVENT"], handleSync);
        window.addEventListener('storage', handleStorage);
        return ()=>{
            active = false;
            window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CMS_SYNC_EVENT"], handleSync);
            window.removeEventListener('storage', handleStorage);
        };
    }, []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const activeCategories = [
            ...snapshot.categories
        ].filter((c)=>c.isActive).sort((a, b)=>a.displayOrder - b.displayOrder);
        const activeStoreCategories = mongoCategories.length > 0 ? mongoCategories.filter((category)=>category.isActive === true && category.audience === 'Women' && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(category.slug)) : activeCategories.map((category)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminCategoryToCategoryInfo"])(category, snapshot.products)).filter((category)=>category.audience === 'Women' && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(category.slug));
        const collectionSource = mongoCollections.length > 0 ? mongoCollections : snapshot.collections;
        const activeCollections = collectionSource.filter((collection)=>collection.isActive).map((collection)=>{
            const products = mongoProducts.filter((product)=>collection.productIds.includes(product.id) || product.collection === collection.slug);
            if (products.length === 0) return null;
            return {
                ...collection,
                productIds: products.map((product)=>product.id),
                image: products[0].image
            };
        }).filter((collection)=>collection !== null).sort((a, b)=>a.displayOrder - b.displayOrder);
        const activeStoreCollections = activeCollections.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminCollectionToCollectionInfo"]);
        const publishedProducts = mongoProducts;
        const approvedReviews = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storefrontSync$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getApprovedReviews"])(snapshot);
        return {
            snapshot,
            hydrated,
            catalogLoading,
            catalogError,
            publishedProducts,
            activeCategories,
            activeStoreCategories,
            activeCollections,
            activeStoreCollections,
            approvedReviews,
            homepageConfig: snapshot.homepageConfig,
            contentPages: snapshot.contentPages,
            settings: snapshot.settings
        };
    }, [
        snapshot,
        hydrated,
        catalogLoading,
        catalogError,
        mongoProducts,
        mongoCategories,
        mongoCollections
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StorefrontCmsContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/StorefrontCmsContext.tsx",
        lineNumber: 264,
        columnNumber: 5
    }, this);
}
function useStorefrontCms() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(StorefrontCmsContext);
    if (!ctx) {
        throw new Error('useStorefrontCms must be used within StorefrontCmsProvider');
    }
    return ctx;
}
}),"[project]/src/data/adminMockData.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ADMIN_IMAGES",
    ()=>ADMIN_IMAGES,
    "INITIAL_ADMIN_CATEGORIES",
    ()=>INITIAL_ADMIN_CATEGORIES,
    "INITIAL_ADMIN_COLLECTIONS",
    ()=>INITIAL_ADMIN_COLLECTIONS,
    "INITIAL_ADMIN_COUPONS",
    ()=>INITIAL_ADMIN_COUPONS,
    "INITIAL_ADMIN_CUSTOMERS",
    ()=>INITIAL_ADMIN_CUSTOMERS,
    "INITIAL_ADMIN_NOTIFICATIONS",
    ()=>INITIAL_ADMIN_NOTIFICATIONS,
    "INITIAL_ADMIN_ORDERS",
    ()=>INITIAL_ADMIN_ORDERS,
    "INITIAL_ADMIN_PRODUCTS",
    ()=>INITIAL_ADMIN_PRODUCTS,
    "INITIAL_ADMIN_REVIEWS",
    ()=>INITIAL_ADMIN_REVIEWS,
    "INITIAL_ADMIN_SETTINGS",
    ()=>INITIAL_ADMIN_SETTINGS,
    "INITIAL_CONTENT_PAGES",
    ()=>INITIAL_CONTENT_PAGES,
    "INITIAL_HOMEPAGE_CONFIG",
    ()=>INITIAL_HOMEPAGE_CONFIG,
    "LAST_30_DAYS_REVENUE",
    ()=>LAST_30_DAYS_REVENUE,
    "LAST_7_DAYS_REVENUE",
    ()=>LAST_7_DAYS_REVENUE,
    "MONTHLY_REVENUE_DATA",
    ()=>MONTHLY_REVENUE_DATA,
    "formatAdminPkr",
    ()=>formatAdminPkr
]);
const ADMIN_IMAGES = {
    bridalHero: '/images/zarza_hero_bridal_1796748249334.jpg',
    bridalSet: '/images/hero_bridal_gold_set_1796227151793.jpg',
    jhumka: '/images/gold_jhumka_earrings_1796227151935.jpg',
    ring: '/images/diamond_gold_ring_1796227152462.jpg',
    bangles: '/images/gold_bangles_stack_1796227152887.jpg',
    bracelet: '/images/mens_signet_chain_1796227152695.jpg',
    coupleRings: '/images/couple_rings_gift_box_1796227154377.jpg',
    handbag: '/images/zarza_bag_handbag_1796748248551.jpg',
    hairBow: '/images/zarza_hair_bow_clip_1796748249175.jpg',
    perfume: '/images/zarza_perfume_fragrance_1796748249650.jpg',
    watch: '/images/zarza_watch_sunglasses_1796748249474.jpg',
    giftBox: '/images/zarza_gift_box_1796748250198.jpg'
};
function formatAdminPkr(amount) {
    return `Rs. ${amount.toLocaleString('en-PK')}`;
}
const INITIAL_ADMIN_CATEGORIES = [
    {
        id: 'cat-1',
        name: 'Earrings',
        slug: 'earrings',
        parentCategory: null,
        subcategories: [
            'Pearl Jhumkas',
            'Bow Drops',
            'Chandbali',
            'Minimal Studs'
        ],
        description: 'Hand-crafted pearl jhumkas, bow drops, and kundan chandbalis for festive and everyday wear.',
        image: ADMIN_IMAGES.jhumka,
        displayOrder: 1,
        isActive: true,
        productCount: 42
    },
    {
        id: 'cat-2',
        name: 'Necklaces',
        slug: 'necklaces',
        parentCategory: null,
        subcategories: [
            'Stone Collars',
            'Kundan Chokers',
            'Pendant Chains',
            'Rani Haar'
        ],
        description: 'Royal stone collars, luminous chokers, and delicate champagne-gold pendants.',
        image: ADMIN_IMAGES.bridalSet,
        displayOrder: 2,
        isActive: true,
        productCount: 36
    },
    {
        id: 'cat-3',
        name: 'Rings',
        slug: 'rings',
        parentCategory: null,
        subcategories: [
            'Solitaire Halos',
            'Cocktail Rings',
            'Stacking Bands',
            'Adjustable Rings'
        ],
        description: 'Micro-pave solitaire rings and adjustable gold-finish bands.',
        image: ADMIN_IMAGES.ring,
        displayOrder: 3,
        isActive: true,
        productCount: 28
    },
    {
        id: 'cat-4',
        name: 'Bracelets',
        slug: 'bracelets',
        parentCategory: null,
        subcategories: [
            'Tennis Bracelets',
            'Charm Links',
            'Cuff Bracelets'
        ],
        description: 'Sleek zircon-lined bracelets and delicate wrist links for effortless stacking.',
        image: ADMIN_IMAGES.bracelet,
        displayOrder: 4,
        isActive: true,
        productCount: 21
    },
    {
        id: 'cat-5',
        name: 'Bangles',
        slug: 'bangles',
        parentCategory: null,
        subcategories: [
            'Diamond Style Sets',
            'Polki Kadas',
            'Daily Gold Pairs'
        ],
        description: 'Artisan bangles and celebratory kadas finished in champagne gold plating.',
        image: ADMIN_IMAGES.bangles,
        displayOrder: 5,
        isActive: true,
        productCount: 31
    },
    {
        id: 'cat-6',
        name: 'Anklets',
        slug: 'anklets',
        parentCategory: null,
        subcategories: [
            'Pearl Payal',
            'Minimal Chains',
            'Mehndi Bells'
        ],
        description: 'Delicate pearl-drop payals and slim golden anklets crafted for comfort.',
        image: ADMIN_IMAGES.coupleRings,
        displayOrder: 6,
        isActive: true,
        productCount: 14
    },
    {
        id: 'cat-7',
        name: 'Bridal Jewelry',
        slug: 'bridal-jewelry',
        parentCategory: null,
        subcategories: [
            'Barat Suites',
            'Walima Sets',
            'Maang Tikka & Jhoomar'
        ],
        description: 'Complete heirloom bridal necklaces, jhumkas, and maang tikka ensembles.',
        image: ADMIN_IMAGES.bridalHero,
        displayOrder: 7,
        isActive: true,
        productCount: 19
    },
    {
        id: 'cat-8',
        name: 'Jewelry Sets',
        slug: 'jewelry-sets',
        parentCategory: 'Bridal Jewelry',
        subcategories: [
            'Necklace + Earrings',
            'Choker + Tikka',
            'Festive Combos'
        ],
        description: 'Matched necklace and earring suites curated for Eid, Nikkah, and evening receptions.',
        image: ADMIN_IMAGES.bridalSet,
        displayOrder: 8,
        isActive: true,
        productCount: 24
    },
    {
        id: 'cat-9',
        name: 'Hair Accessories',
        slug: 'hair-accessories',
        parentCategory: null,
        subcategories: [
            'Satin Bows',
            'Crystal Claw Clips',
            'Pearl Hairpins'
        ],
        description: 'Chocolate silk bows, butterfly crystal claw clips, and bridal hair pins.',
        image: ADMIN_IMAGES.hairBow,
        displayOrder: 9,
        isActive: true,
        productCount: 18
    },
    {
        id: 'cat-10',
        name: 'Bags & Purses',
        slug: 'bags-purses',
        parentCategory: null,
        subcategories: [
            'Structured Totes',
            'Evening Clutches',
            'Crossbody Bags'
        ],
        description: 'Vegan-leather mocha totes, cream shoulder bags, and embroidered festive clutches.',
        image: ADMIN_IMAGES.handbag,
        displayOrder: 10,
        isActive: true,
        productCount: 22
    },
    {
        id: 'cat-11',
        name: 'Watches',
        slug: 'watches',
        parentCategory: null,
        subcategories: [
            'Rose-Gold Mesh',
            'Leather Strap',
            'Bracelet Watches'
        ],
        description: 'Refined dark-dial rose-gold timepieces and feminine everyday watches.',
        image: ADMIN_IMAGES.watch,
        displayOrder: 11,
        isActive: true,
        productCount: 12
    },
    {
        id: 'cat-12',
        name: 'Beauty & Fragrance',
        slug: 'beauty-fragrance',
        parentCategory: null,
        subcategories: [
            'Eau de Parfum',
            'Body Mist',
            'Gift Coffrets'
        ],
        description: 'Signature warm rose, amber musk, and jasmine fine fragrances.',
        image: ADMIN_IMAGES.perfume,
        displayOrder: 12,
        isActive: true,
        productCount: 9
    },
    {
        id: 'cat-13',
        name: 'Gift Collections',
        slug: 'gift-collections',
        parentCategory: null,
        subcategories: [
            'Eid Hampers',
            'Bridesmaid Boxes',
            'Anniversary Sets'
        ],
        description: 'Signature ribboned ivory gift boxes paired with handwritten keepsake cards.',
        image: ADMIN_IMAGES.giftBox,
        displayOrder: 13,
        isActive: true,
        productCount: 11
    }
];
const INITIAL_ADMIN_PRODUCTS = [
    {
        id: 'prod-1',
        name: 'Elegant Pearl Jhumka',
        slug: 'elegant-pearl-jhumka',
        sku: 'EJ-001',
        category: 'Earrings',
        subcategory: 'Pearl Jhumkas',
        description: 'Hand-strung freshwater pearl drops suspended beneath 22K gold-plated dome jhumkas with delicate filigree domes.',
        images: [
            ADMIN_IMAGES.jhumka,
            ADMIN_IMAGES.giftBox
        ],
        price: 3199,
        salePrice: 2499,
        stock: 45,
        sizes: [
            'Medium Drop (4.5 cm)',
            'Grand Bridal (6 cm)'
        ],
        colors: [
            'Champagne Gold',
            'Antique Gold'
        ],
        material: '22K Gold-Plated Brass & Freshwater Pearl',
        variations: [
            {
                id: 'v1',
                size: 'Medium Drop (4.5 cm)',
                color: 'Champagne Gold',
                material: 'Brass & Pearl'
            },
            {
                id: 'v2',
                size: 'Grand Bridal (6 cm)',
                color: 'Antique Gold',
                material: 'Brass & Pearl'
            }
        ],
        tags: [
            'Jhumka',
            'Pearl',
            'Festive',
            'Best Seller'
        ],
        showOnHomepage: true,
        featured: true,
        bestSeller: true,
        newArrival: true,
        onSale: true,
        status: 'Published',
        soldCount: 1245,
        createdAt: '2025-11-12'
    },
    {
        id: 'prod-2',
        name: 'Royal Stone Necklace',
        slug: 'royal-stone-necklace',
        sku: 'RN-002',
        category: 'Necklaces',
        subcategory: 'Stone Collars',
        description: 'Regal multi-strand bridal stone collar accented with luminous teardrop pearls and floral medallions.',
        images: [
            ADMIN_IMAGES.bridalSet,
            ADMIN_IMAGES.bridalHero
        ],
        price: 5499,
        salePrice: 3999,
        stock: 32,
        sizes: [
            'Adjustable Dori'
        ],
        colors: [
            'Champagne & Pearl',
            'Ivory Gold'
        ],
        material: 'AAA Cubic Zirconia & Alloy',
        variations: [
            {
                id: 'v3',
                size: 'Adjustable Dori',
                color: 'Champagne & Pearl',
                material: 'Zircon & Alloy'
            }
        ],
        tags: [
            'Necklace',
            'Bridal',
            'Kundan'
        ],
        showOnHomepage: true,
        featured: true,
        bestSeller: true,
        newArrival: true,
        onSale: true,
        status: 'Published',
        soldCount: 982,
        createdAt: '2025-11-15'
    },
    {
        id: 'prod-3',
        name: 'Diamond Style Bangles',
        slug: 'diamond-style-bangles',
        sku: 'DB-003',
        category: 'Bangles',
        subcategory: 'Diamond Style Sets',
        description: 'Twin radiant zircon-studded bangles crafted with precision stone settings and secure hinge clasps.',
        images: [
            ADMIN_IMAGES.bangles,
            ADMIN_IMAGES.watch
        ],
        price: 3999,
        salePrice: 2999,
        stock: 28,
        sizes: [
            '2.4 (Small-Medium)',
            '2.6 (Medium-Large)'
        ],
        colors: [
            'Gold & White Stone'
        ],
        material: '18K Gold-Plated Cubic Zirconia',
        variations: [
            {
                id: 'v4',
                size: '2.4 (Small-Medium)',
                color: 'Gold & White Stone',
                material: 'Cubic Zirconia'
            },
            {
                id: 'v5',
                size: '2.6 (Medium-Large)',
                color: 'Gold & White Stone',
                material: 'Cubic Zirconia'
            }
        ],
        tags: [
            'Bangles',
            'Zircon',
            'Eid'
        ],
        showOnHomepage: true,
        featured: true,
        bestSeller: true,
        newArrival: true,
        onSale: true,
        status: 'Published',
        soldCount: 876,
        createdAt: '2025-11-18'
    },
    {
        id: 'prod-4',
        name: 'Bow Pearl Earrings',
        slug: 'bow-pearl-earrings',
        sku: 'BP-004',
        category: 'Earrings',
        subcategory: 'Bow Drops',
        description: 'Dainty ribbon-bow studs crowned with shimmering micro-crystals and cascading ivory pearl jhumka drops.',
        images: [
            ADMIN_IMAGES.jhumka,
            ADMIN_IMAGES.hairBow
        ],
        price: 1999,
        salePrice: 1499,
        stock: 5,
        sizes: [
            'Standard (3.2 cm)'
        ],
        colors: [
            'Soft Gold',
            'Rose Gold'
        ],
        material: 'Zircon & Faux Pearl',
        variations: [
            {
                id: 'v6',
                size: 'Standard (3.2 cm)',
                color: 'Soft Gold',
                material: 'Zircon & Faux Pearl'
            }
        ],
        tags: [
            'Earrings',
            'Bow',
            'Everyday'
        ],
        showOnHomepage: true,
        featured: false,
        bestSeller: false,
        newArrival: true,
        onSale: true,
        status: 'Published',
        soldCount: 540,
        createdAt: '2025-11-22'
    },
    {
        id: 'prod-5',
        name: 'Golden Bracelet',
        slug: 'golden-bracelet',
        sku: 'GB-005',
        category: 'Bracelets',
        subcategory: 'Tennis Bracelets',
        description: 'Slim articulated golden cuff bracelet accented with bezel-set shimmer stones and mirror-polish bevels.',
        images: [
            ADMIN_IMAGES.bangles,
            ADMIN_IMAGES.bracelet
        ],
        price: 2499,
        salePrice: 1999,
        stock: 7,
        sizes: [
            'Free Size (Oval Clasp)'
        ],
        colors: [
            'Yellow Gold'
        ],
        material: 'Stainless Steel 18K Plated',
        variations: [
            {
                id: 'v7',
                size: 'Free Size (Oval Clasp)',
                color: 'Yellow Gold',
                material: 'Stainless Steel 18K Plated'
            }
        ],
        tags: [
            'Bracelet',
            'Minimal',
            'Anti-Tarnish'
        ],
        showOnHomepage: true,
        featured: false,
        bestSeller: true,
        newArrival: true,
        onSale: true,
        status: 'Published',
        soldCount: 612,
        createdAt: '2025-11-25'
    },
    {
        id: 'prod-6',
        name: 'Luxury Watch',
        slug: 'luxury-watch',
        sku: 'LW-006',
        category: 'Watches',
        subcategory: 'Rose-Gold Mesh',
        description: 'Slim champagne rose-gold timepiece featuring a midnight sunray dial, crystal hour markers, and waterproof case.',
        images: [
            ADMIN_IMAGES.watch,
            ADMIN_IMAGES.giftBox
        ],
        price: 6999,
        salePrice: 4999,
        stock: 19,
        sizes: [
            '32mm Dial'
        ],
        colors: [
            'Rose Gold / Black Dial',
            'Champagne Gold'
        ],
        material: 'Stainless Mesh Alloy & Mineral Glass',
        variations: [
            {
                id: 'v8',
                size: '32mm Dial',
                color: 'Rose Gold / Black Dial',
                material: 'Alloy & Mineral Glass'
            }
        ],
        tags: [
            'Watch',
            'Timepiece',
            'Luxury'
        ],
        showOnHomepage: true,
        featured: true,
        bestSeller: true,
        newArrival: false,
        onSale: true,
        status: 'Published',
        soldCount: 734,
        createdAt: '2025-10-14'
    },
    {
        id: 'prod-7',
        name: 'Stylish Handbag',
        slug: 'stylish-handbag',
        sku: 'SH-007',
        category: 'Bags & Purses',
        subcategory: 'Structured Totes',
        description: 'Structured mocha-tan handbag finished with brushed champagne gold clasps and detachable crossbody strap.',
        images: [
            ADMIN_IMAGES.handbag,
            ADMIN_IMAGES.giftBox
        ],
        price: 7499,
        salePrice: 5499,
        stock: 14,
        sizes: [
            'Medium Tote (28 x 21 cm)'
        ],
        colors: [
            'Mocha Tan',
            'Warm Ivory'
        ],
        material: 'Pebbled Vegan Leather',
        variations: [
            {
                id: 'v9',
                size: 'Medium Tote (28 x 21 cm)',
                color: 'Mocha Tan',
                material: 'Pebbled Vegan Leather'
            },
            {
                id: 'v10',
                size: 'Medium Tote (28 x 21 cm)',
                color: 'Warm Ivory',
                material: 'Pebbled Vegan Leather'
            }
        ],
        tags: [
            'Handbag',
            'Tote',
            'Everyday'
        ],
        showOnHomepage: true,
        featured: true,
        bestSeller: true,
        newArrival: false,
        onSale: true,
        status: 'Published',
        soldCount: 689,
        createdAt: '2025-10-18'
    },
    {
        id: 'prod-8',
        name: 'Butterfly Hair Clip',
        slug: 'butterfly-hair-clip',
        sku: 'HC-008',
        category: 'Hair Accessories',
        subcategory: 'Crystal Claw Clips',
        description: 'Sculpted golden butterfly hair claw paved with fine crystal stones for secure updos and half-tied styles.',
        images: [
            ADMIN_IMAGES.hairBow,
            ADMIN_IMAGES.giftBox
        ],
        price: 1499,
        salePrice: 999,
        stock: 64,
        sizes: [
            'Large Claw (8.5 cm)'
        ],
        colors: [
            'Champagne Crystal'
        ],
        material: 'Plated Metal Alloy & Rhinestone',
        variations: [
            {
                id: 'v11',
                size: 'Large Claw (8.5 cm)',
                color: 'Champagne Crystal',
                material: 'Metal Alloy'
            }
        ],
        tags: [
            'Hair Clip',
            'Butterfly',
            'Accessory'
        ],
        showOnHomepage: true,
        featured: false,
        bestSeller: true,
        newArrival: false,
        onSale: true,
        status: 'Published',
        soldCount: 1120,
        createdAt: '2025-10-20'
    },
    {
        id: 'prod-9',
        name: 'Choker Necklace',
        slug: 'choker-necklace',
        sku: 'CN-009',
        category: 'Bridal Jewelry',
        subcategory: 'Barat Suites',
        description: 'Heirloom-inspired kundan and pearl choker designed to frame formal wedding necklines with graceful weight.',
        images: [
            ADMIN_IMAGES.bridalSet,
            ADMIN_IMAGES.bridalHero
        ],
        price: 4499,
        salePrice: 3499,
        stock: 3,
        sizes: [
            'Adjustable Silk Cord'
        ],
        colors: [
            'Antique Kundan'
        ],
        material: 'Hand-Set Kundan & Pearl',
        variations: [
            {
                id: 'v12',
                size: 'Adjustable Silk Cord',
                color: 'Antique Kundan',
                material: 'Kundan & Pearl'
            }
        ],
        tags: [
            'Choker',
            'Bridal',
            'Low Stock'
        ],
        showOnHomepage: true,
        featured: true,
        bestSeller: true,
        newArrival: false,
        onSale: true,
        status: 'Published',
        soldCount: 590,
        createdAt: '2025-10-28'
    },
    {
        id: 'prod-10',
        name: 'Ring Collection',
        slug: 'ring-collection',
        sku: 'RC-010',
        category: 'Rings',
        subcategory: 'Solitaire Halos',
        description: 'Radiant oval-cut solitaire cocktail ring framed with micro-pave halo stones on a slender gold band.',
        images: [
            ADMIN_IMAGES.ring,
            ADMIN_IMAGES.coupleRings
        ],
        price: 2499,
        salePrice: 1799,
        stock: 0,
        sizes: [
            'Adjustable (6–8)'
        ],
        colors: [
            '18K Gold Halo'
        ],
        material: 'Cubic Zirconia & Brass',
        variations: [
            {
                id: 'v13',
                size: 'Adjustable (6–8)',
                color: '18K Gold Halo',
                material: 'Cubic Zirconia'
            }
        ],
        tags: [
            'Ring',
            'Solitaire',
            'Restocking'
        ],
        showOnHomepage: true,
        featured: false,
        bestSeller: true,
        newArrival: false,
        onSale: true,
        status: 'Published',
        soldCount: 488,
        createdAt: '2025-11-01'
    },
    {
        id: 'prod-11',
        name: 'Ambre Rose Eau de Parfum',
        slug: 'ambre-rose-eau-de-parfum',
        sku: 'BF-011',
        category: 'Beauty & Fragrance',
        subcategory: 'Eau de Parfum',
        description: 'Warm Damask rose, toasted saffron, and creamy sandalwood bottled in faceted blush crystal glass (50ml).',
        images: [
            ADMIN_IMAGES.perfume,
            ADMIN_IMAGES.giftBox
        ],
        price: 4299,
        salePrice: 3699,
        stock: 22,
        sizes: [
            '50 ml'
        ],
        colors: [
            'Amber Blush Bottle'
        ],
        material: 'Eau de Parfum',
        variations: [
            {
                id: 'v14',
                size: '50 ml',
                color: 'Amber Blush Bottle',
                material: 'Eau de Parfum'
            }
        ],
        tags: [
            'Perfume',
            'Fragrance',
            'Gift'
        ],
        showOnHomepage: false,
        featured: true,
        bestSeller: false,
        newArrival: true,
        onSale: true,
        status: 'Published',
        soldCount: 315,
        createdAt: '2025-11-28'
    },
    {
        id: 'prod-12',
        name: 'Zarza Ribboned Gift Box Set',
        slug: 'zarza-ribboned-gift-box-set',
        sku: 'GC-012',
        category: 'Gift Collections',
        subcategory: 'Eid Hampers',
        description: 'Champagne-ribboned ivory gift box curated with pearl drops, floral keepsake note, and satin pouch.',
        images: [
            ADMIN_IMAGES.giftBox,
            ADMIN_IMAGES.jhumka
        ],
        price: 6499,
        salePrice: 4799,
        stock: 16,
        sizes: [
            'Deluxe Gift Box'
        ],
        colors: [
            'Champagne Ivory'
        ],
        material: 'Curated Set',
        variations: [
            {
                id: 'v15',
                size: 'Deluxe Gift Box',
                color: 'Champagne Ivory',
                material: 'Curated Set'
            }
        ],
        tags: [
            'Gift Box',
            'Eid',
            'Hamper'
        ],
        showOnHomepage: false,
        featured: true,
        bestSeller: false,
        newArrival: false,
        onSale: true,
        status: 'Draft',
        soldCount: 198,
        createdAt: '2025-12-02'
    }
];
const INITIAL_ADMIN_COLLECTIONS = [
    {
        id: 'col-1',
        name: 'New Arrivals',
        slug: 'new-arrivals',
        subtitle: 'Freshly crafted pearls, filigree jhumkas & seasonal silhouettes',
        description: 'Discover our newest hand-finished earrings, necklaces, and bracelets for every occasion.',
        image: ADMIN_IMAGES.jhumka,
        productIds: [
            'prod-1',
            'prod-2',
            'prod-3',
            'prod-4',
            'prod-5',
            'prod-11'
        ],
        displayOrder: 1,
        isActive: true,
        featuredOnHome: true
    },
    {
        id: 'col-2',
        name: 'Best Sellers',
        slug: 'best-sellers',
        subtitle: 'Most loved staples across Lahore, Karachi & Islamabad',
        description: 'Patron-favorite icons rated 4.9★ for featherlight comfort, enduring champagne plating, and gift-ready presentation.',
        image: ADMIN_IMAGES.bangles,
        productIds: [
            'prod-1',
            'prod-2',
            'prod-3',
            'prod-6',
            'prod-7',
            'prod-8',
            'prod-9',
            'prod-10'
        ],
        displayOrder: 2,
        isActive: true,
        featuredOnHome: true
    },
    {
        id: 'col-3',
        name: 'Bridal Collection',
        slug: 'bridal-atelier',
        subtitle: 'For your special day — polki chokers, pearl jhumkas & bridal sets',
        description: 'Designed in Pakistan for Mehndi, Nikah, Barat, and Walima ceremonies, balancing heritage artistry with featherlight wearability.',
        image: ADMIN_IMAGES.bridalSet,
        productIds: [
            'prod-1',
            'prod-2',
            'prod-3',
            'prod-9'
        ],
        displayOrder: 3,
        isActive: true,
        featuredOnHome: true
    },
    {
        id: 'col-4',
        name: 'Everyday Jewelry',
        slug: 'everyday-fine-gold',
        subtitle: 'Minimalist bracelets, refined rings, and delicate necklaces',
        description: 'Effortless daily essentials curated for university, office, and evening dinners with anti-tarnish finishes.',
        image: ADMIN_IMAGES.ring,
        productIds: [
            'prod-4',
            'prod-5',
            'prod-6',
            'prod-7',
            'prod-8',
            'prod-10'
        ],
        displayOrder: 4,
        isActive: true,
        featuredOnHome: false
    },
    {
        id: 'col-5',
        name: 'Luxury Collection',
        slug: 'royal-heritage-kundan',
        subtitle: 'Heirloom-inspired stone collars, kundan chokers, and pearl drops',
        description: 'Our atelier showcase uniting classic South Asian filigree and floral latticework with signature champagne gold.',
        image: ADMIN_IMAGES.bridalHero,
        productIds: [
            'prod-2',
            'prod-6',
            'prod-9',
            'prod-11'
        ],
        displayOrder: 5,
        isActive: true,
        featuredOnHome: false
    },
    {
        id: 'col-6',
        name: 'Sale Collection',
        slug: 'sale-collection',
        subtitle: 'Up to 50% OFF — limited festive markdowns on signature favorites',
        description: 'Celebrate the season with curated markdowns across earrings, necklaces, bangles, and rings.',
        image: ADMIN_IMAGES.bangles,
        productIds: [
            'prod-1',
            'prod-2',
            'prod-3',
            'prod-4',
            'prod-5',
            'prod-6',
            'prod-7',
            'prod-8',
            'prod-9',
            'prod-10'
        ],
        displayOrder: 6,
        isActive: true,
        featuredOnHome: true
    }
];
const INITIAL_ADMIN_CUSTOMERS = [
    {
        id: 'cust-1',
        name: 'Ayesha Khan',
        email: 'ayesha.khan@example.pk',
        phone: '+92 300 4128891',
        city: 'Lahore',
        address: 'House 14-B, Street 7, DHA Phase 5, Lahore',
        joinedDate: '2025-04-12',
        totalOrders: 6,
        totalSpending: 34250,
        status: 'VIP'
    },
    {
        id: 'cust-2',
        name: 'Fatima Ali',
        email: 'fatima.ali@example.pk',
        phone: '+92 321 9045123',
        city: 'Karachi',
        address: 'Apartment 5C, Clifton Block 2, Karachi',
        joinedDate: '2025-06-19',
        totalOrders: 4,
        totalSpending: 21400,
        status: 'VIP'
    },
    {
        id: 'cust-3',
        name: 'Sara Ahmed',
        email: 'sara.ahmed@example.pk',
        phone: '+92 333 5517820',
        city: 'Islamabad',
        address: 'House 9, Street 22, Sector F-7/2, Islamabad',
        joinedDate: '2025-07-08',
        totalOrders: 3,
        totalSpending: 19800,
        status: 'Active'
    },
    {
        id: 'cust-4',
        name: 'Hina Malik',
        email: 'hina.malik@example.pk',
        phone: '+92 301 7743190',
        city: 'Rawalpindi',
        address: 'Villa 22, Bahria Town Phase 4, Rawalpindi',
        joinedDate: '2025-08-24',
        totalOrders: 2,
        totalSpending: 10998,
        status: 'Active'
    },
    {
        id: 'cust-5',
        name: 'Zainab Tariq',
        email: 'zainab.tariq@example.pk',
        phone: '+92 345 2190844',
        city: 'Multan',
        address: '19-A Model Town, Bosan Road, Multan',
        joinedDate: '2025-09-14',
        totalOrders: 5,
        totalSpending: 28650,
        status: 'VIP'
    },
    {
        id: 'cust-6',
        name: 'Maham Raza',
        email: 'maham.raza@example.pk',
        phone: '+92 312 6641209',
        city: 'Faisalabad',
        address: 'Peoples Colony No. 1, Street 4, Faisalabad',
        joinedDate: '2025-10-30',
        totalOrders: 1,
        totalSpending: 4999,
        status: 'Active'
    }
];
const INITIAL_ADMIN_ORDERS = [
    {
        id: '#ORD-10248',
        customerId: 'cust-1',
        customerName: 'Ayesha Khan',
        customerEmail: 'ayesha.khan@example.pk',
        customerPhone: '+92 300 4128891',
        shippingAddress: 'House 14-B, Street 7, DHA Phase 5',
        city: 'Lahore',
        date: 'Dec 8, 2025',
        subtotal: 12550,
        shippingFee: 0,
        total: 12550,
        paymentMethod: 'COD',
        paymentStatus: 'Paid',
        status: 'Delivered',
        items: [
            {
                productId: 'prod-2',
                name: 'Royal Stone Necklace',
                sku: 'RN-002',
                image: ADMIN_IMAGES.bridalSet,
                quantity: 2,
                unitPrice: 3999,
                variant: 'Champagne & Pearl'
            },
            {
                productId: 'prod-1',
                name: 'Elegant Pearl Jhumka',
                sku: 'EJ-001',
                image: ADMIN_IMAGES.jhumka,
                quantity: 1,
                unitPrice: 2499,
                variant: 'Medium Drop'
            },
            {
                productId: 'prod-5',
                name: 'Golden Bracelet',
                sku: 'GB-005',
                image: ADMIN_IMAGES.bangles,
                quantity: 1,
                unitPrice: 2053,
                variant: 'Yellow Gold'
            }
        ],
        notes: 'Include handwritten gift note.'
    },
    {
        id: '#ORD-10247',
        customerId: 'cust-2',
        customerName: 'Fatima Ali',
        customerEmail: 'fatima.ali@example.pk',
        customerPhone: '+92 321 9045123',
        shippingAddress: 'Apartment 5C, Clifton Block 2',
        city: 'Karachi',
        date: 'Dec 8, 2025',
        subtotal: 8750,
        shippingFee: 0,
        total: 8750,
        paymentMethod: 'JazzCash',
        paymentStatus: 'Paid',
        status: 'Processing',
        items: [
            {
                productId: 'prod-7',
                name: 'Stylish Handbag',
                sku: 'SH-007',
                image: ADMIN_IMAGES.handbag,
                quantity: 1,
                unitPrice: 5499,
                variant: 'Mocha Tan'
            },
            {
                productId: 'prod-9',
                name: 'Choker Necklace',
                sku: 'CN-009',
                image: ADMIN_IMAGES.bridalSet,
                quantity: 1,
                unitPrice: 3251,
                variant: 'Antique Kundan'
            }
        ]
    },
    {
        id: '#ORD-10246',
        customerId: 'cust-3',
        customerName: 'Sara Ahmed',
        customerEmail: 'sara.ahmed@example.pk',
        customerPhone: '+92 333 5517820',
        shippingAddress: 'House 9, Street 22, Sector F-7/2',
        city: 'Islamabad',
        date: 'Dec 7, 2025',
        subtotal: 15200,
        shippingFee: 0,
        total: 15200,
        paymentMethod: 'COD',
        paymentStatus: 'Pending',
        status: 'Pending',
        items: [
            {
                productId: 'prod-6',
                name: 'Luxury Watch',
                sku: 'LW-006',
                image: ADMIN_IMAGES.watch,
                quantity: 2,
                unitPrice: 4999,
                variant: 'Rose Gold'
            },
            {
                productId: 'prod-3',
                name: 'Diamond Style Bangles',
                sku: 'DB-003',
                image: ADMIN_IMAGES.bangles,
                quantity: 1,
                unitPrice: 2999,
                variant: 'Size 2.4'
            },
            {
                productId: 'prod-4',
                name: 'Bow Pearl Earrings',
                sku: 'BP-004',
                image: ADMIN_IMAGES.jhumka,
                quantity: 1,
                unitPrice: 2203,
                variant: 'Soft Gold'
            }
        ]
    },
    {
        id: '#ORD-10245',
        customerId: 'cust-4',
        customerName: 'Hina Malik',
        customerEmail: 'hina.malik@example.pk',
        customerPhone: '+92 301 7743190',
        shippingAddress: 'Villa 22, Bahria Town Phase 4',
        city: 'Rawalpindi',
        date: 'Dec 6, 2025',
        subtotal: 5499,
        shippingFee: 0,
        total: 5499,
        paymentMethod: 'Easypaisa',
        paymentStatus: 'Paid',
        status: 'Shipped',
        items: [
            {
                productId: 'prod-7',
                name: 'Stylish Handbag',
                sku: 'SH-007',
                image: ADMIN_IMAGES.handbag,
                quantity: 1,
                unitPrice: 5499,
                variant: 'Warm Ivory'
            }
        ]
    },
    {
        id: '#ORD-10244',
        customerId: 'cust-5',
        customerName: 'Zainab Tariq',
        customerEmail: 'zainab.tariq@example.pk',
        customerPhone: '+92 345 2190844',
        shippingAddress: '19-A Model Town, Bosan Road',
        city: 'Multan',
        date: 'Dec 5, 2025',
        subtotal: 2499,
        shippingFee: 250,
        total: 2749,
        paymentMethod: 'COD',
        paymentStatus: 'Pending',
        status: 'Delivered',
        items: [
            {
                productId: 'prod-1',
                name: 'Elegant Pearl Jhumka',
                sku: 'EJ-001',
                image: ADMIN_IMAGES.jhumka,
                quantity: 1,
                unitPrice: 2499,
                variant: 'Champagne Gold'
            }
        ]
    },
    {
        id: '#ORD-10243',
        customerId: 'cust-6',
        customerName: 'Maham Raza',
        customerEmail: 'maham.raza@example.pk',
        customerPhone: '+92 312 6641209',
        shippingAddress: 'Peoples Colony No. 1, Street 4',
        city: 'Faisalabad',
        date: 'Dec 4, 2025',
        subtotal: 4999,
        shippingFee: 0,
        total: 4999,
        paymentMethod: 'Card / Bank',
        paymentStatus: 'Refunded',
        status: 'Cancelled',
        items: [
            {
                productId: 'prod-6',
                name: 'Luxury Watch',
                sku: 'LW-006',
                image: ADMIN_IMAGES.watch,
                quantity: 1,
                unitPrice: 4999,
                variant: 'Rose Gold'
            }
        ]
    }
];
const INITIAL_ADMIN_COUPONS = [
    {
        id: 'cpn-1',
        code: 'ZARZA15',
        discountType: 'Percentage',
        discountValue: 15,
        minOrderAmount: 3000,
        expiryDate: '2026-03-31',
        usageLimit: 500,
        usedCount: 214,
        isActive: true
    },
    {
        id: 'cpn-2',
        code: 'BRIDAL1000',
        discountType: 'Fixed',
        discountValue: 1000,
        minOrderAmount: 8000,
        expiryDate: '2026-06-30',
        usageLimit: 200,
        usedCount: 68,
        isActive: true
    },
    {
        id: 'cpn-3',
        code: 'EIDGLOW20',
        discountType: 'Percentage',
        discountValue: 20,
        minOrderAmount: 4500,
        expiryDate: '2025-12-31',
        usageLimit: 300,
        usedCount: 295,
        isActive: false
    }
];
const INITIAL_ADMIN_REVIEWS = [
    {
        id: 'rev-1',
        productId: 'prod-1',
        productName: 'Elegant Pearl Jhumka',
        productImage: ADMIN_IMAGES.jhumka,
        customerName: 'Ayesha Khan',
        city: 'Lahore',
        rating: 5,
        comment: 'Absolutely in love with my purchase! The quality is amazing and delivery was super fast.',
        date: 'Dec 6, 2025',
        status: 'Approved'
    },
    {
        id: 'rev-2',
        productId: 'prod-2',
        productName: 'Royal Stone Necklace',
        productImage: ADMIN_IMAGES.bridalSet,
        customerName: 'Fatima Ali',
        city: 'Karachi',
        rating: 5,
        comment: 'Wore the Royal Stone Necklace for my sister’s Walima in Clifton. Lightweight, luminous, and packaged safely.',
        date: 'Dec 5, 2025',
        status: 'Pending'
    },
    {
        id: 'rev-3',
        productId: 'prod-7',
        productName: 'Stylish Handbag',
        productImage: ADMIN_IMAGES.handbag,
        customerName: 'Zainab Tariq',
        city: 'Multan',
        rating: 4,
        comment: 'Beautiful stitching and sturdy gold clasp. Looks far more expensive than the price tag.',
        date: 'Dec 3, 2025',
        status: 'Pending'
    },
    {
        id: 'rev-4',
        productId: 'prod-8',
        productName: 'Butterfly Hair Clip',
        productImage: ADMIN_IMAGES.hairBow,
        customerName: 'Hina Malik',
        city: 'Rawalpindi',
        rating: 5,
        comment: 'Holds thick hair effortlessly without slipping and sparkles beautifully under indoor lights.',
        date: 'Nov 29, 2025',
        status: 'Approved'
    }
];
const INITIAL_HOMEPAGE_CONFIG = {
    announcementBarEnabled: true,
    announcementBarText: 'Free Delivery All Over Pakistan on Orders Above Rs. 3000',
    heroBanners: [
        {
            id: 'hero-1',
            title: 'Timeless Elegance in Every Detail',
            subtitle: 'Women’s Jewelry  •  Bridal Sets  •  Pearl  •  Gold',
            ctaLabel: 'Shop the Collection',
            ctaLink: '/shop',
            image: ADMIN_IMAGES.bridalHero,
            active: true
        },
        {
            id: 'hero-2',
            title: 'Bridal Heritage Atelier',
            subtitle: 'Bridal Sets  •  Kundan  •  Pearl Drops  •  Bangles',
            ctaLabel: 'Explore Bridal Edit',
            ctaLink: '/collections/bridal-atelier',
            image: ADMIN_IMAGES.bridalSet,
            active: true
        },
        {
            id: 'hero-3',
            title: 'Minimal & Statement Jewelry',
            subtitle: 'Earrings  •  Necklaces  •  Rings  •  Bangles',
            ctaLabel: 'Shop Jewelry',
            ctaLink: '/shop',
            image: ADMIN_IMAGES.bridalHero,
            active: true
        }
    ],
    promoBanners: [
        {
            id: 'promo-1',
            title: 'Bridal Collection',
            subtitle: 'For Your Special Day',
            ctaLabel: 'Explore Now',
            ctaLink: '/collections/bridal-atelier',
            image: ADMIN_IMAGES.bridalSet,
            active: true
        },
        {
            id: 'promo-2',
            title: 'Up to 50% OFF',
            subtitle: 'On Selected Items',
            ctaLabel: 'Shop Sale',
            ctaLink: '/shop?discount=discounted',
            image: ADMIN_IMAGES.bangles,
            active: true
        }
    ],
    showCategories: true,
    categoriesTitle: 'Shop by Category',
    featuredCategoryIds: [
        'cat-7',
        'cat-10',
        'cat-9',
        'cat-12',
        'cat-11',
        'cat-13'
    ],
    showNewArrivals: true,
    newArrivalsTitle: 'New Arrivals',
    showBestSellers: true,
    bestSellersTitle: 'Best Sellers',
    showFeaturedProducts: true,
    featuredProductsTitle: 'Featured Products',
    showSaleBanner: true,
    saleHeading: 'Up to 50% OFF On Selected Items',
    showTestimonials: true,
    testimonialsTitle: 'Our Happy Customers',
    showNewsletter: true,
    newsletterTitle: 'Subscribe to Our Newsletter',
    newsletterSubtitle: 'Get exclusive offers, new arrivals & more!',
    sectionOrder: [
        'categories',
        'newArrivals',
        'promoBanners',
        'bestSellers',
        'testimonials'
    ],
    footerTagline: 'Timeless Elegance in Every Detail',
    footerCopyrightText: 'All Rights Reserved.',
    footerOriginNote: 'Made with ♥ in Pakistan'
};
const INITIAL_CONTENT_PAGES = [
    {
        id: 'pg-1',
        slug: 'about-us',
        title: 'About Us',
        metaDescription: 'Learn about STARRY women’s jewelry and heritage craftsmanship in Pakistan.',
        body: 'Founded in Lahore, STARRY curates hand-finished pearl jhumkas, kundan chokers, bridal sets, and refined women’s jewelry for modern Pakistani wardrobes.',
        status: 'Published',
        updatedAt: 'Dec 2, 2025'
    },
    {
        id: 'pg-2',
        slug: 'contact-us',
        title: 'Contact Us',
        metaDescription: 'Get in touch with Zarza boutiques in Lahore, Karachi, and Islamabad.',
        body: 'Visit our flagship studios on MM Alam Road Lahore, Clifton Karachi, and F-7 Islamabad, or message our concierge via WhatsApp at +92 300 842 9104 Monday through Saturday.',
        status: 'Published',
        updatedAt: 'Dec 1, 2025'
    },
    {
        id: 'pg-3',
        slug: 'faqs',
        title: 'FAQs',
        metaDescription: 'Frequently asked questions on orders, sizing, and jewelry care.',
        body: 'All orders above Rs. 3,000 qualify for complimentary insured nationwide delivery across Pakistan. Cash on Delivery, JazzCash, Easypaisa, Visa, and Mastercard are accepted.',
        status: 'Published',
        updatedAt: 'Nov 24, 2025'
    },
    {
        id: 'pg-4',
        slug: 'shipping-policy',
        title: 'Shipping Policy',
        metaDescription: 'Nationwide Pakistan delivery timelines and shipping fees.',
        body: 'Orders placed before 4:00 PM PKT dispatch the same business day via insured courier. Major cities arrive in 2–3 working days; nationwide delivery takes 3–5 working days.',
        status: 'Published',
        updatedAt: 'Nov 20, 2025'
    },
    {
        id: 'pg-5',
        slug: 'return-policy',
        title: 'Return Policy',
        metaDescription: '7-day exchange and return guidelines for Zarza orders.',
        body: 'Unused pieces in original sealed packaging may be exchanged or returned within 7 days of delivery. Bridal custom orders are eligible for store credit adjustment.',
        status: 'Published',
        updatedAt: 'Nov 19, 2025'
    },
    {
        id: 'pg-6',
        slug: 'privacy-policy',
        title: 'Privacy Policy',
        metaDescription: 'Customer privacy and payment data protection standards.',
        body: 'Zarza Jewels & Accessories encrypts personal contact and shipping records solely for order fulfillment, courier tracking, and authorized customer support.',
        status: 'Published',
        updatedAt: 'Nov 12, 2025'
    },
    {
        id: 'pg-7',
        slug: 'terms-and-conditions',
        title: 'Terms & Conditions',
        metaDescription: 'Terms governing purchases on Zarza Jewels & Accessories.',
        body: 'All prices are listed in Pakistani Rupees (PKR). Promotional codes apply prior to shipping calculations and cannot be combined unless specified.',
        status: 'Draft',
        updatedAt: 'Nov 10, 2025'
    }
];
const INITIAL_ADMIN_NOTIFICATIONS = [
    {
        id: 'notif-1',
        title: 'New COD Order #ORD-10248',
        detail: 'Ayesha Khan placed an order for Rs. 12,550 in Lahore.',
        time: '8 mins ago',
        type: 'order',
        read: false,
        href: '/admin/orders'
    },
    {
        id: 'notif-2',
        title: 'Low Stock Alert: Choker Necklace',
        detail: 'Only 3 units remaining for SKU CN-009.',
        time: '32 mins ago',
        type: 'stock',
        read: false,
        href: '/admin/inventory'
    },
    {
        id: 'notif-3',
        title: 'Out of Stock: Ring Collection',
        detail: 'SKU RC-010 reached 0 units. Restock recommended.',
        time: '2 hours ago',
        type: 'stock',
        read: false,
        href: '/admin/inventory'
    },
    {
        id: 'notif-4',
        title: 'New Product Review Pending',
        detail: 'Fatima Ali left a 5-star review on Royal Stone Necklace.',
        time: '5 hours ago',
        type: 'review',
        read: true,
        href: '/admin/reviews'
    }
];
const INITIAL_ADMIN_SETTINGS = {
    general: {
        storeName: 'Zarza',
        contactEmail: 'info@zarza.pk',
        phoneNumber: '+92 300 1234567',
        address: '42-B MM Alam Road, Gulberg III, Lahore, Pakistan',
        currency: 'PKR (Rs.)',
        logoUrl: ADMIN_IMAGES.bridalHero
    },
    store: {
        description: 'Premium Pakistani women’s jewelry, bridal suites, pearl jhumkas, necklaces, rings, and bangles.',
        instagram: 'https://instagram.com/zarzajewels.pk',
        facebook: 'https://facebook.com/zarzajewels.pk',
        tiktok: 'https://tiktok.com/@zarzajewels',
        youtube: 'https://youtube.com/@zarzajewels',
        storeStatus: 'Live'
    },
    shipping: {
        standardChargePkr: 250,
        freeShippingThresholdPkr: 3000,
        estimatedDays: '2–4 Business Days',
        zones: [
            {
                name: 'Lahore & Punjab',
                feePkr: 200,
                enabled: true
            },
            {
                name: 'Karachi & Sindh',
                feePkr: 250,
                enabled: true
            },
            {
                name: 'Islamabad & Rawalpindi',
                feePkr: 200,
                enabled: true
            },
            {
                name: 'KP, Balochistan & AJK',
                feePkr: 350,
                enabled: true
            }
        ]
    },
    payment: {
        codEnabled: true,
        bankTransferEnabled: true,
        bankDetails: 'Meezan Bank Ltd — Zarza Jewels (PK42 MEZN 0002 1801 0458 9912)',
        jazzCashEnabled: true,
        easypaisaEnabled: true,
        cardGatewayEnabled: true,
        merchantId: 'ZARZA-PK-78412'
    },
    tax: {
        taxEnabled: true,
        taxPercentage: 5,
        pricesIncludeTax: true,
        taxLabel: 'GST'
    },
    notifications: {
        newOrderAlerts: true,
        lowStockAlerts: true,
        lowStockThreshold: 10,
        customerOrderConfirmation: true,
        customerDispatchUpdates: true
    },
    security: {
        adminName: 'Ayesha Siddiqui',
        adminEmail: 'admin@zarza.pk',
        role: 'Store Director',
        twoFactorEnabled: true,
        sessionTimeoutMinutes: 60
    }
};
const MONTHLY_REVENUE_DATA = [
    {
        month: 'Jan',
        revenue: 185000,
        orders: 78
    },
    {
        month: 'Feb',
        revenue: 198000,
        orders: 84
    },
    {
        month: 'Mar',
        revenue: 215000,
        orders: 92
    },
    {
        month: 'Apr',
        revenue: 242000,
        orders: 104
    },
    {
        month: 'May',
        revenue: 278000,
        orders: 118
    },
    {
        month: 'Jun',
        revenue: 205000,
        orders: 89
    },
    {
        month: 'Jul',
        revenue: 248000,
        orders: 102
    },
    {
        month: 'Aug',
        revenue: 312000,
        orders: 132
    },
    {
        month: 'Sep',
        revenue: 265000,
        orders: 114
    },
    {
        month: 'Oct',
        revenue: 289000,
        orders: 121
    },
    {
        month: 'Nov',
        revenue: 358000,
        orders: 148
    },
    {
        month: 'Dec',
        revenue: 456780,
        orders: 186
    }
];
const LAST_30_DAYS_REVENUE = [
    {
        label: 'Nov 10',
        revenue: 28000,
        orders: 12
    },
    {
        label: 'Nov 13',
        revenue: 42000,
        orders: 19
    },
    {
        label: 'Nov 17',
        revenue: 54000,
        orders: 24
    },
    {
        label: 'Nov 20',
        revenue: 39000,
        orders: 17
    },
    {
        label: 'Nov 24',
        revenue: 62000,
        orders: 28
    },
    {
        label: 'Nov 28',
        revenue: 74000,
        orders: 31
    },
    {
        label: 'Dec 1',
        revenue: 68000,
        orders: 29
    },
    {
        label: 'Dec 4',
        revenue: 81000,
        orders: 34
    },
    {
        label: 'Dec 8',
        revenue: 94000,
        orders: 38
    }
];
const LAST_7_DAYS_REVENUE = [
    {
        label: 'Mon',
        revenue: 42000,
        orders: 18
    },
    {
        label: 'Tue',
        revenue: 51000,
        orders: 22
    },
    {
        label: 'Wed',
        revenue: 47000,
        orders: 20
    },
    {
        label: 'Thu',
        revenue: 64000,
        orders: 27
    },
    {
        label: 'Fri',
        revenue: 78000,
        orders: 32
    },
    {
        label: 'Sat',
        revenue: 89000,
        orders: 36
    },
    {
        label: 'Sun',
        revenue: 85780,
        orders: 31
    }
];
}),"[project]/src/data/catalog.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BLOG_POSTS",
    ()=>BLOG_POSTS,
    "CATEGORIES",
    ()=>CATEGORIES,
    "COLLECTIONS",
    ()=>COLLECTIONS,
    "CUSTOMER_REVIEWS",
    ()=>CUSTOMER_REVIEWS,
    "HOME_CATEGORY_SLUGS",
    ()=>HOME_CATEGORY_SLUGS,
    "IMAGES",
    ()=>IMAGES,
    "PAKISTAN_CITIES",
    ()=>PAKISTAN_CITIES,
    "PRODUCTS",
    ()=>PRODUCTS,
    "formatPkr",
    ()=>formatPkr,
    "getDiscountPercent",
    ()=>getDiscountPercent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-ssr] (ecmascript)");
;
const IMAGES = {
    zarzaHeroBridal: '/images/zarza_hero_bridal_1796748249334.jpg',
    zarzaBagHandbag: '/images/zarza_bag_handbag_1796748248551.jpg',
    zarzaHairBowClip: '/images/zarza_hair_bow_clip_1796748249175.jpg',
    zarzaPerfumeFragrance: '/images/zarza_perfume_fragrance_1796748249650.jpg',
    zarzaWatchSunglasses: '/images/zarza_watch_sunglasses_1796748249474.jpg',
    zarzaGiftBox: '/images/zarza_gift_box_1796748250198.jpg',
    heroBridal: '/images/hero_bridal_gold_set_1796227151793.jpg',
    jhumkaEarrings: '/images/gold_jhumka_earrings_1796227151935.jpg',
    diamondRing: '/images/diamond_gold_ring_1796227152462.jpg',
    banglesStack: '/images/gold_bangles_stack_1796227152887.jpg',
    mensSignet: '/images/mens_signet_chain_1796227152695.jpg',
    coupleGift: '/images/couple_rings_gift_box_1796227154377.jpg'
};
const ALL_CATEGORIES = [
    {
        slug: 'jewelry',
        name: 'Jewelry',
        tagline: 'Pearl jhumkas, royal stone necklaces, bangles, and statement rings',
        audience: 'Women',
        image: IMAGES.heroBridal
    },
    {
        slug: 'bags-purses',
        name: 'Bags & Purses',
        tagline: 'Structured mocha totes, evening clutches, and daily leather bags',
        audience: 'Women',
        image: IMAGES.zarzaBagHandbag
    },
    {
        slug: 'hair-accessories',
        name: 'Hair Accessories',
        tagline: 'Chocolate satin bows, pearl pins, and crystal butterfly claw clips',
        audience: 'Women',
        image: IMAGES.zarzaHairBowClip
    },
    {
        slug: 'beauty-fragrance',
        name: 'Beauty & Fragrance',
        tagline: 'Warm amber rose scents and signature velvet vanity mists',
        audience: 'Women',
        image: IMAGES.zarzaPerfumeFragrance
    },
    {
        slug: 'fashion-accessories',
        name: 'Fashion Accessories',
        tagline: 'Rose-gold timepieces, tortoiseshell eyewear, and silk accents',
        audience: 'Women',
        image: IMAGES.zarzaWatchSunglasses
    },
    {
        slug: 'gift-collections',
        name: 'Gift Collections',
        tagline: 'Ribboned ivory keepsake boxes curated for Eid, Nikah, and birthdays',
        audience: 'Curated',
        image: IMAGES.zarzaGiftBox
    },
    {
        slug: 'womens-jewellery',
        name: "Women's Jewelry",
        tagline: 'Bridal chokers, solitaire rings, and gold-plated heirlooms',
        audience: 'Women',
        image: IMAGES.heroBridal
    },
    {
        slug: 'rings',
        name: 'Rings',
        tagline: 'Stone halos, adjustable cocktail rings, and stackable bands',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.diamondRing
    },
    {
        slug: 'earrings',
        name: 'Earrings',
        tagline: 'Pearl jhumkas, bow drops, and everyday stud pairings',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.jhumkaEarrings
    },
    {
        slug: 'necklaces',
        name: 'Necklaces',
        tagline: 'Bridal stone chokers and delicate layered collarbone pendants',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.heroBridal
    },
    {
        slug: 'bangles',
        name: 'Bangles & Bracelets',
        tagline: 'Diamond-cut stone bangles and sculpted gold cuffs',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.banglesStack
    },
    {
        slug: 'gift-collection',
        name: 'Gifts',
        tagline: 'Presentation-boxed keepsakes for weddings and milestones',
        audience: 'Curated',
        image: IMAGES.zarzaGiftBox
    }
];
const CATEGORIES = ALL_CATEGORIES.filter((category)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(category.slug));
const HOME_CATEGORY_SLUGS = [
    'jewelry',
    'womens-jewellery',
    'rings',
    'earrings',
    'necklaces',
    'bangles'
];
const COLLECTIONS = [
    {
        slug: 'bridal-atelier',
        title: 'Bridal Collection',
        subtitle: 'For your special day — polki chokers, pearl jhumkas & bridal sets',
        description: 'Designed in Pakistan for Mehndi, Nikah, Barat, and Walima ceremonies, balancing heritage artistry with featherlight wearability.',
        image: IMAGES.heroBridal,
        pieceCount: 24
    },
    {
        slug: 'royal-heritage-kundan',
        title: 'Heritage Jhumkas & Bangles',
        subtitle: 'Hand-set pearl drops and diamond-style kadas',
        description: 'Inspired by classic South Asian filigree and floral latticework, crafted in rich champagne gold finishes.',
        image: IMAGES.banglesStack,
        pieceCount: 18
    },
    {
        slug: 'everyday-fine-gold',
        title: 'Everyday Fine Gold',
        subtitle: 'Elegant rings, bracelets, and necklaces for everyday wear',
        description: 'Effortless daily essentials curated for university, office, and evening dinners across Lahore, Karachi, and Islamabad.',
        image: IMAGES.diamondRing,
        pieceCount: 32
    }
];
const RAW_PRODUCTS = [
    // --- 5 NEW ARRIVALS (matching reference screenshot) ---
    {
        id: 'zar-01',
        slug: 'elegant-pearl-jhumka',
        name: 'Elegant Pearl Jhumka',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'earrings',
            'womens-jewellery'
        ],
        collection: 'royal-heritage-kundan',
        audience: 'her',
        gender: 'Women',
        productType: 'Pearl',
        pricePkr: 2499,
        oldPricePkr: 3199,
        rating: 4.9,
        reviewCount: 48,
        releaseOrder: 20,
        salesRank: 92,
        image: IMAGES.jhumkaEarrings,
        gallery: [
            IMAGES.jhumkaEarrings,
            IMAGES.heroBridal
        ],
        purityOptions: [
            'Champagne Gold Plated',
            'Antique Gold Finish'
        ],
        sizeOptions: [
            'Standard Drop (5.5 cm)'
        ],
        weightGrams: '22.0 g (Pair)',
        shortDescription: 'Handcrafted champagne-gold filigree jhumkas finished with clustered freshwater-style pearl drops.',
        description: 'Lightweight festive jhumka earrings featuring intricate dome beadwork and delicate pearl tassels designed for all-day comfort at Eid and wedding gatherings.',
        craftsmanshipNotes: [
            'Nickel-free hypoallergenic push backs',
            'Double-strung ivory pearl fringe',
            'Anti-tarnish lacquer seal for humid climates'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'New',
        tag: 'New'
    },
    {
        id: 'zar-02',
        slug: 'royal-stone-necklace',
        name: 'Royal Stone Necklace',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'necklaces',
            'womens-jewellery'
        ],
        collection: 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: 'Polki & Kundan',
        pricePkr: 3999,
        oldPricePkr: 5499,
        rating: 5.0,
        reviewCount: 64,
        releaseOrder: 19,
        salesRank: 95,
        image: IMAGES.heroBridal,
        gallery: [
            IMAGES.heroBridal,
            IMAGES.jhumkaEarrings
        ],
        purityOptions: [
            'Champagne Gold + Pearl',
            'Kundan Ivory Finish'
        ],
        sizeOptions: [
            'Adjustable Dori (15–20 in)'
        ],
        weightGrams: '54.0 g',
        shortDescription: 'Regal multi-strand bridal stone collar accented with luminous teardrop pearls and floral medallions.',
        description: 'Designed as an effortless statement piece for Barat, Walima, and festive dinners, featuring hand-set crystal stones and matching adjustable silk dori.',
        craftsmanshipNotes: [
            'Flexible articulated links sit flat on collarbone',
            'Soft velvet backing for skin comfort',
            'Includes STARRY keepsake pouch'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'Hot',
        tag: 'Hot'
    },
    {
        id: 'zar-03',
        slug: 'diamond-style-bangles',
        name: 'Diamond Style Bangles',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'bangles',
            'womens-jewellery'
        ],
        collection: 'royal-heritage-kundan',
        audience: 'her',
        gender: 'Women',
        productType: 'Diamond & Gemstone',
        pricePkr: 2999,
        oldPricePkr: 3999,
        rating: 4.9,
        reviewCount: 39,
        releaseOrder: 18,
        salesRank: 88,
        image: IMAGES.banglesStack,
        gallery: [
            IMAGES.banglesStack,
            IMAGES.diamondRing
        ],
        purityOptions: [
            'Champagne Gold Zircon',
            'Rose Gold Zircon'
        ],
        sizeOptions: [
            '2.2 (S)',
            '2.4 (M)',
            '2.6 (L)'
        ],
        weightGrams: '34.5 g (Pair)',
        shortDescription: 'Faceted cubic zirconia kadas set in sculpted gold-tone metalwork for brilliant evening sparkle.',
        description: 'Precision-cut crystal stones set along smooth bevelled bangles that pair beautifully stacked or worn solo with formal eastern and western attire.',
        craftsmanshipNotes: [
            'Hinged hidden clasp for easy wear',
            'AAA-grade faceted zircon stones',
            'Scratch-resistant mirror interior'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'New',
        tag: 'New'
    },
    {
        id: 'zar-04',
        slug: 'bow-pearl-earrings',
        name: 'Bow Pearl Earrings',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'earrings',
            'gift-collections'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: 'Pearl',
        pricePkr: 1499,
        oldPricePkr: 1999,
        rating: 4.8,
        reviewCount: 31,
        releaseOrder: 17,
        salesRank: 84,
        image: IMAGES.jhumkaEarrings,
        gallery: [
            IMAGES.jhumkaEarrings,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            '18K Gold Plated',
            'Champagne Rose'
        ],
        sizeOptions: [
            'Compact Drop (3.2 cm)'
        ],
        weightGrams: '11.4 g (Pair)',
        shortDescription: 'Dainty crystal bow studs suspending mini pearl bells for soft, feminine everyday charm.',
        description: 'A charming modern twist on classic Pakistani jhumkis, featuring micro-pavé bow tops and luminous ivory pearl drops ideal for brunches and gifting.',
        craftsmanshipNotes: [
            'Featherlight 11.4g pair weight',
            'Micro-pavé crystal bow setting',
            'Gift-ready velvet card backing'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'Sale',
        tag: 'Sale'
    },
    {
        id: 'zar-05',
        slug: 'golden-bracelet',
        name: 'Golden Bracelet',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'bangles',
            'womens-jewellery'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 1999,
        oldPricePkr: 2499,
        rating: 4.8,
        reviewCount: 27,
        releaseOrder: 16,
        salesRank: 81,
        image: IMAGES.banglesStack,
        gallery: [
            IMAGES.banglesStack,
            IMAGES.zarzaWatchSunglasses
        ],
        purityOptions: [
            '18K Yellow Gold Tone',
            'Rose Gold Tone'
        ],
        sizeOptions: [
            '16 cm',
            '17.5 cm',
            'Adjustable'
        ],
        weightGrams: '14.2 g',
        shortDescription: 'Sculpted floral-cut golden cuff bracelet accented with delicate shimmer stones.',
        description: 'Designed to stack seamlessly beside your everyday watch, this slender bracelet offers warm champagne brilliance with a secure click-lock clasp.',
        craftsmanshipNotes: [
            'Water-resistant PVD gold finish',
            'Secure oval spring clasp',
            'Smooth rounded comfort edges'
        ],
        isNewArrival: true,
        inStock: true
    },
    // --- 5 BEST SELLERS (matching reference screenshot) ---
    {
        id: 'zar-06',
        slug: 'luxury-watch',
        name: 'Luxury Watch',
        category: 'fashion-accessories',
        categoryLabel: 'Fashion Accessories',
        secondaryCategories: [
            'gift-collections'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 4999,
        oldPricePkr: 6399,
        rating: 4.9,
        reviewCount: 89,
        releaseOrder: 15,
        salesRank: 99,
        image: IMAGES.zarzaWatchSunglasses,
        gallery: [
            IMAGES.zarzaWatchSunglasses,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            'Rose Gold / Obsidian Dial',
            'Champagne / Ivory Dial'
        ],
        sizeOptions: [
            'Adjustable Link Strap'
        ],
        weightGrams: '64.0 g',
        shortDescription: 'Sunburst dark-dial ladies wristwatch with rose-gold link bracelet and mineral crystal glass.',
        description: 'Precision quartz movement encased in a slim rose-gold plated bezel, paired with classic baton hour markers for timeless office-to-evening elegance.',
        craftsmanshipNotes: [
            'Japanese quartz movement with 1-year warranty',
            'Scratch-resistant mineral crystal dial',
            'Complimentary link-adjustment pin included'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-07',
        slug: 'stylish-handbag',
        name: 'Stylish Handbag',
        category: 'bags-purses',
        categoryLabel: 'Bags & Purses',
        secondaryCategories: [
            'fashion-accessories'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 5499,
        oldPricePkr: 7499,
        rating: 4.9,
        reviewCount: 74,
        releaseOrder: 14,
        salesRank: 97,
        image: IMAGES.zarzaBagHandbag,
        gallery: [
            IMAGES.zarzaBagHandbag,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            'Warm Mocha Tan',
            'Ivory Cream'
        ],
        sizeOptions: [
            'Medium Tote (29 × 21 cm)'
        ],
        weightGrams: '540 g',
        shortDescription: 'Structured pebbled vegan-leather handbag with champagne gold turn-lock clasp and detachable strap.',
        description: 'Roomy enough for daily essentials while holding a sharp architectural silhouette. Features twin top handles, zippered divider pocket, and soft suede-touch lining.',
        craftsmanshipNotes: [
            'Brushed gold-tone turn-lock hardware',
            'Detachable crossbody strap included',
            'Protective metal base studs'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-08',
        slug: 'butterfly-hair-clip',
        name: 'Butterfly Hair Clip',
        category: 'hair-accessories',
        categoryLabel: 'Hair Accessories',
        secondaryCategories: [
            'gift-collections'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: 'Diamond & Gemstone',
        pricePkr: 999,
        oldPricePkr: 1499,
        rating: 4.9,
        reviewCount: 112,
        releaseOrder: 13,
        salesRank: 96,
        image: IMAGES.zarzaHairBowClip,
        gallery: [
            IMAGES.zarzaHairBowClip,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            'Champagne Crystal',
            'Antique Pearl'
        ],
        sizeOptions: [
            'Medium Claw (8.5 cm)'
        ],
        weightGrams: '28.0 g',
        shortDescription: 'Delicate openwork gold butterfly claw clip encrusted with shimmering crystals for effortless updos.',
        description: 'Engineered with a strong concealed spring that holds thick or fine hair comfortably without tugging, adding luminous bridal-inspired detail to half-up hairstyles.',
        craftsmanshipNotes: [
            'High-tension rustproof metal spring',
            'Hand-set crystal wing filigree',
            'Rounded interior teeth prevent snags'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-09',
        slug: 'choker-necklace',
        name: 'Choker Necklace',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'necklaces',
            'womens-jewellery'
        ],
        collection: 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: 'Polki & Kundan',
        pricePkr: 3499,
        oldPricePkr: 4499,
        rating: 4.9,
        reviewCount: 57,
        releaseOrder: 12,
        salesRank: 94,
        image: IMAGES.heroBridal,
        gallery: [
            IMAGES.heroBridal,
            IMAGES.banglesStack
        ],
        purityOptions: [
            'Champagne Gold Kundan',
            'Pearl Ivory'
        ],
        sizeOptions: [
            'Adjustable Collar'
        ],
        weightGrams: '48.0 g',
        shortDescription: 'Closely fitted scalloped choker woven with kundan-cut stones and warm gold bead edging.',
        description: 'A classic festive choker crafted to elevate organza, silk, and velvet ensembles with rich heritage detail and seamless collarbone contour.',
        craftsmanshipNotes: [
            'Hand-strung braided dori closure',
            'Polished bezel settings catch candlelight',
            'Includes matching stud earrings'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-10',
        slug: 'ring-collection',
        name: 'Ring Collection',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'rings',
            'womens-jewellery'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: 'Diamond & Gemstone',
        pricePkr: 1799,
        oldPricePkr: 2499,
        rating: 4.8,
        reviewCount: 43,
        releaseOrder: 11,
        salesRank: 90,
        image: IMAGES.diamondRing,
        gallery: [
            IMAGES.diamondRing,
            IMAGES.coupleGift
        ],
        purityOptions: [
            '18K Gold Halo',
            'Champagne Pavé'
        ],
        sizeOptions: [
            'Adjustable (Size 6–8)',
            'Size 7',
            'Size 8'
        ],
        weightGrams: '6.8 g',
        shortDescription: 'Radiant oval-cut solitaire cocktail ring framed with micro-pavé halo stones on a slender gold band.',
        description: 'Designed to wear solo as an engagement-inspired statement or stacked with slim gold bands for festive evenings.',
        craftsmanshipNotes: [
            'Comfort-fit smooth inner shank',
            'Prong-set luminous centre stone',
            'Presented in STARRY signature ring box'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    // --- ADDITIONAL CURATED PIECES FOR ALL 6 CATEGORIES ---
    {
        id: 'zar-11',
        slug: 'mocha-satin-hair-bow',
        name: 'Mocha Silk Satin Hair Bow',
        category: 'hair-accessories',
        categoryLabel: 'Hair Accessories',
        secondaryCategories: [
            'fashion-accessories'
        ],
        collection: 'gentlemen-edit',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 850,
        oldPricePkr: 1150,
        rating: 4.9,
        reviewCount: 34,
        releaseOrder: 10,
        salesRank: 83,
        image: IMAGES.zarzaHairBowClip,
        gallery: [
            IMAGES.zarzaHairBowClip
        ],
        purityOptions: [
            'Espresso Brown Silk',
            'Champagne Ivory Silk'
        ],
        sizeOptions: [
            'Classic Tail (14 cm)'
        ],
        weightGrams: '18.0 g',
        shortDescription: 'Double-layered chocolate satin ribbon bow with French alligator barrette clip.',
        description: 'Rich woven satin holds a crisp silhouette all day, effortlessly elevating half-up waves and low ponytails.',
        craftsmanshipNotes: [
            'No-slip gold alligator clip backing',
            'Fray-resistant sealed ribbon ends'
        ],
        inStock: true,
        tag: 'Sale'
    },
    {
        id: 'zar-12',
        slug: 'ambre-rose-eau-de-parfum',
        name: 'Ambre Rosé Eau de Parfum (50ml)',
        category: 'beauty-fragrance',
        categoryLabel: 'Beauty & Fragrance',
        secondaryCategories: [
            'gift-collections'
        ],
        collection: 'gentlemen-edit',
        audience: 'gift',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 4250,
        oldPricePkr: 5200,
        rating: 5.0,
        reviewCount: 52,
        releaseOrder: 9,
        salesRank: 87,
        image: IMAGES.zarzaPerfumeFragrance,
        gallery: [
            IMAGES.zarzaPerfumeFragrance,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            '50 ml Eau de Parfum'
        ],
        sizeOptions: [
            '50 ml Bottle'
        ],
        weightGrams: '210 g',
        shortDescription: 'Warm Damask rose, golden amber, and Madagascar vanilla mist housed in faceted amber glass.',
        description: 'Crafted for lasting sillage across Pakistan’s warm evenings, blending luminous florals with soft sandalwood and toasted amber.',
        craftsmanshipNotes: [
            '18% fragrance oil concentration',
            'Weighted polished gold-tone cap'
        ],
        inStock: true,
        badge: 'Hot',
        tag: 'Signature Scent'
    },
    {
        id: 'zar-13',
        slug: 'zarza-velvet-gift-hamper',
        name: 'STARRY Ribboned Gift Box Set',
        category: 'gift-collections',
        categoryLabel: 'Gift Collections',
        secondaryCategories: [
            'gift-collection',
            'jewelry'
        ],
        collection: 'gentlemen-edit',
        audience: 'gift',
        gender: 'Women',
        productType: 'Pearl',
        pricePkr: 4799,
        oldPricePkr: 6499,
        rating: 5.0,
        reviewCount: 41,
        releaseOrder: 8,
        salesRank: 86,
        image: IMAGES.zarzaGiftBox,
        gallery: [
            IMAGES.zarzaGiftBox,
            IMAGES.jhumkaEarrings,
            IMAGES.zarzaPerfumeFragrance
        ],
        purityOptions: [
            'Pearl Studs + Mini Scent',
            'Bangles + Hair Clip Set'
        ],
        sizeOptions: [
            'Archival Gift Box'
        ],
        weightGrams: '320 g',
        shortDescription: 'Champagne-ribboned ivory gift box curated with pearl drops, floral keepsake note, and satin pouch.',
        description: 'Ready to present for Eid, Nikah favors, bridesmaids, or birthdays with a handwritten calligraphy gift card included upon request.',
        craftsmanshipNotes: [
            'Textured cream presentation box with satin bow',
            'Complimentary personalized note card'
        ],
        inStock: true,
        badge: 'Sale',
        tag: 'Gift Set'
    },
    {
        id: 'zar-14',
        slug: 'noor-e-mahal-polki-bridal-set',
        name: 'Noor-e-Mahal Polki Bridal Set',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'necklaces',
            'womens-jewellery'
        ],
        collection: 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: 'Polki & Kundan',
        pricePkr: 14500,
        oldPricePkr: 18500,
        rating: 5.0,
        reviewCount: 42,
        releaseOrder: 7,
        salesRank: 85,
        image: IMAGES.zarzaHeroBridal,
        gallery: [
            IMAGES.zarzaHeroBridal,
            IMAGES.heroBridal,
            IMAGES.jhumkaEarrings
        ],
        purityOptions: [
            '22K Champagne Gold Finish'
        ],
        sizeOptions: [
            'Complete Bridal Set (Necklace + Jhumkas + Tikka)'
        ],
        weightGrams: '112 g',
        shortDescription: 'Full ceremonial bridal choker, jhumka earrings, and maang tikka set with uncut polki stones and pearl drops.',
        description: 'Our flagship STARRY Bridal Atelier ensemble designed to frame classic maroon and ivory bridal lehengas effortlessly.',
        craftsmanshipNotes: [
            'Complete 3-piece bridal suite',
            'Hand-strung pearl tassels'
        ],
        inStock: true,
        tag: 'Bridal'
    }
];
const PRODUCTS = RAW_PRODUCTS.map((p)=>({
        ...p,
        price: p.oldPricePkr ?? p.pricePkr,
        discountPrice: p.oldPricePkr ? p.pricePkr : null,
        images: p.gallery.length ? p.gallery : [
            p.image
        ],
        sku: p.id.toUpperCase(),
        stock: p.inStock ? 12 : 0,
        material: p.productType,
        weight: p.weightGrams,
        featured: Boolean(p.isBestSeller),
        isFeatured: false,
        isActive: true
    })).filter((product)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(product.gender, product.category));
const CUSTOMER_REVIEWS = [
    {
        id: 'rev-1',
        customerName: 'Ayesha Khan',
        city: 'Lahore',
        purchasedItem: 'Royal Stone Necklace & Pearl Jhumkas',
        rating: 5,
        quote: 'Absolutely in love with my purchase! The quality is amazing and delivery was super fast. ♥',
        date: 'December 2025'
    },
    {
        id: 'rev-2',
        customerName: 'Zara Siddiqui',
        city: 'Karachi',
        purchasedItem: 'Diamond Style Bangles',
        rating: 5,
        quote: 'Beautifully finished bangles with a comfortable fit. Arrived quickly and safely packaged.',
        date: 'November 2025'
    },
    {
        id: 'rev-3',
        customerName: 'Hira Tariq',
        city: 'Islamabad',
        purchasedItem: 'Pearl Jhumka Earrings',
        rating: 5,
        quote: 'So lightweight and radiant under evening lights, with careful finishing and a comfortable fit.',
        date: 'November 2025'
    },
    {
        id: 'rev-4',
        customerName: 'Mahnoor Raza',
        city: 'Multan',
        purchasedItem: 'Bridal Collection Polki Set',
        rating: 5,
        quote: 'Ordered for my sister’s Nikah and every guest asked where the jewelry was from. Exceptional finishing and warm Cash on Delivery support.',
        date: 'October 2025'
    }
];
const BLOG_POSTS = [
    {
        id: 'blog-1',
        slug: 'styling-pearl-jhumkas-for-pakistani-weddings',
        title: 'How to Style Pearl Jhumkas & Kundan Chokers Across Wedding Events',
        category: 'Bridal Styling',
        publishedAt: 'December 2025',
        readTime: '4 min read',
        excerpt: 'From daytime Mehndi florals to Walima evening glamour, discover effortless layering with STARRY’s signature pearl and stone pieces.',
        image: IMAGES.heroBridal,
        content: [
            'A thoughtfully curated wedding look balances statement neckwear with luminous ear drops without overpowering embroidered fabrics.',
            'For sunlit Nikkah and Mehndi mornings, pair our Elegant Pearl Jhumkas with a delicate ring. For evening receptions, frame velvet or silk necklines with our Royal Stone Necklace.'
        ]
    },
    {
        id: 'blog-2',
        slug: 'caring-for-plated-jewelry',
        title: 'Caring for Your Gold-Plated Jewelry',
        category: 'Care Guide',
        publishedAt: 'November 2025',
        readTime: '3 min read',
        excerpt: 'Simple care habits to preserve champagne gold lustre and pearl sheen in humid weather.',
        image: IMAGES.heroBridal,
        content: [
            'Put on jewelry after applying perfume so alcohol mist never settles on delicate pearl finishes.',
            'Store each piece inside its STARRY soft pouch and keep it dry between wears.'
        ]
    }
];
const PAKISTAN_CITIES = [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Rawalpindi',
    'Multan',
    'Faisalabad',
    'Peshawar',
    'Sialkot',
    'Gujranwala',
    'Quetta',
    'Hyderabad',
    'Bahawalpur'
];
function formatPkr(amount) {
    return `Rs. ${amount.toLocaleString('en-PK')}`;
}
function getDiscountPercent(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return null;
    return Math.round((oldPrice - price) / oldPrice * 100);
}
}),"[project]/src/lib/catalogRules.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "WOMENS_JEWELRY_CATEGORY_SLUGS",
    ()=>WOMENS_JEWELRY_CATEGORY_SLUGS,
    "getActiveWomensJewelryCategorySlugs",
    ()=>getActiveWomensJewelryCategorySlugs,
    "isWomensJewelryCategorySlug",
    ()=>isWomensJewelryCategorySlug,
    "isWomensJewelryProduct",
    ()=>isWomensJewelryProduct
]);
const WOMENS_JEWELRY_CATEGORY_SLUGS = [
    'jewelry',
    'womens-jewellery',
    'earrings',
    'necklaces',
    'rings',
    'bracelets',
    'bangles',
    'anklets',
    'nose-pins',
    'jewelry-sets',
    'bridal-jewelry-sets',
    'jewelry-gift-sets',
    'hair-jewelry',
    'brooches',
    'stud-earrings',
    'hoop-earrings',
    'drop-earrings',
    'jhumkas',
    'chandbali',
    'ear-cuffs',
    'pearl-earrings',
    'bridal-earrings',
    'pendant-necklaces',
    'chain-necklaces',
    'choker-necklaces',
    'pearl-necklaces',
    'statement-necklaces',
    'bridal-necklaces',
    'engagement-rings',
    'wedding-rings',
    'solitaire-rings',
    'couple-rings',
    'promise-rings',
    'cocktail-rings',
    'stackable-rings',
    'adjustable-rings',
    'chain-bracelets',
    'charm-bracelets',
    'pearl-bracelets',
    'tennis-bracelets',
    'cuff-bracelets',
    'gold-plated-bangles',
    'bridal-bangles',
    'stone-bangles',
    'kada',
    'hair-clips',
    'hair-pins',
    'maang-tikka',
    'matha-patti',
    'bridal-hair-accessories'
];
const womensJewelryCategorySlugs = new Set(WOMENS_JEWELRY_CATEGORY_SLUGS);
function isWomensJewelryCategorySlug(slug) {
    return typeof slug === 'string' && womensJewelryCategorySlugs.has(slug);
}
function isWomensJewelryProduct(gender, categorySlug) {
    return gender === 'Women' && isWomensJewelryCategorySlug(categorySlug);
}
async function getActiveWomensJewelryCategorySlugs(Category) {
    const slugs = await Category.distinct('slug', {
        isActive: true,
        audience: 'Women',
        slug: {
            $in: [
                ...WOMENS_JEWELRY_CATEGORY_SLUGS
            ]
        }
    });
    return slugs.filter((slug)=>typeof slug === 'string');
}
}),"[project]/src/lib/storefrontSync.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CMS_STORAGE_KEY",
    ()=>CMS_STORAGE_KEY,
    "CMS_SYNC_EVENT",
    ()=>CMS_SYNC_EVENT,
    "adminCategoryToCategoryInfo",
    ()=>adminCategoryToCategoryInfo,
    "adminCollectionToCollectionInfo",
    ()=>adminCollectionToCollectionInfo,
    "adminProductToStoreProduct",
    ()=>adminProductToStoreProduct,
    "adminReviewToReviewItem",
    ()=>adminReviewToReviewItem,
    "getApprovedReviews",
    ()=>getApprovedReviews,
    "getDefaultCmsSnapshot",
    ()=>getDefaultCmsSnapshot,
    "getPublishedStoreProducts",
    ()=>getPublishedStoreProducts,
    "loadCmsSnapshot",
    ()=>loadCmsSnapshot,
    "resetCmsSnapshot",
    ()=>resetCmsSnapshot,
    "saveCmsSnapshot",
    ()=>saveCmsSnapshot,
    "slugifyValue",
    ()=>slugifyValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/adminMockData.ts [app-ssr] (ecmascript)");
;
;
const CMS_STORAGE_KEY = 'zarza_cms_snapshot_v1';
const CMS_SYNC_EVENT = 'zarza-cms-updated';
function slugifyValue(value) {
    return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
}
function getDefaultCmsSnapshot() {
    return {
        products: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_ADMIN_PRODUCTS"],
        categories: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_ADMIN_CATEGORIES"],
        collections: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_ADMIN_COLLECTIONS"],
        reviews: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_ADMIN_REVIEWS"],
        coupons: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_ADMIN_COUPONS"],
        homepageConfig: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_HOMEPAGE_CONFIG"],
        contentPages: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_CONTENT_PAGES"],
        settings: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adminMockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_ADMIN_SETTINGS"],
        updatedAt: '2025-12-09T00:00:00.000Z'
    };
}
function loadCmsSnapshot() {
    const defaults = getDefaultCmsSnapshot();
    if ("TURBOPACK compile-time truthy", 1) {
        return defaults;
    }
    //TURBOPACK unreachable
    ;
}
function saveCmsSnapshot(snapshot) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function resetCmsSnapshot() {
    const defaults = getDefaultCmsSnapshot();
    saveCmsSnapshot(defaults);
    return defaults;
}
const JEWELRY_CATEGORY_SLUGS = new Set([
    'earrings',
    'necklaces',
    'rings',
    'bracelets',
    'bangles',
    'anklets',
    'bridal-jewelry',
    'jewelry-sets'
]);
const FASHION_ACC_SLUGS = new Set([
    'watches',
    'bags-purses',
    'hair-accessories'
]);
function adminCategoryToCategoryInfo(cat, products) {
    const publishedMatching = products.filter((p)=>p.status === 'Published' && (p.category.toLowerCase() === cat.name.toLowerCase() || slugifyValue(p.category) === cat.slug));
    const staticFallback = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"].find((s)=>s.slug === cat.slug);
    return {
        id: cat.id,
        slug: cat.slug,
        name: cat.name,
        tagline: cat.description || staticFallback?.tagline || 'Curated luxury pieces',
        audience: cat.slug === 'gift-collections' ? 'Curated' : 'Women',
        parentCategory: cat.parentCategory ? {
            slug: slugifyValue(cat.parentCategory),
            name: cat.parentCategory
        } : undefined,
        parentCategorySlug: cat.parentCategory ? slugifyValue(cat.parentCategory) : null,
        image: cat.image,
        isActive: cat.isActive,
        productCount: publishedMatching.length > 0 ? publishedMatching.length : cat.productCount
    };
}
function adminProductToStoreProduct(p, categories, collections) {
    const matchedCat = categories.find((c)=>c.name.toLowerCase() === p.category.toLowerCase() || c.slug === slugifyValue(p.category));
    const categorySlug = matchedCat?.slug ?? slugifyValue(p.category);
    const secondaryCategories = [];
    if (JEWELRY_CATEGORY_SLUGS.has(categorySlug)) {
        secondaryCategories.push('jewelry', 'womens-jewellery');
    }
    if (FASHION_ACC_SLUGS.has(categorySlug)) {
        secondaryCategories.push('fashion-accessories');
    }
    if (categorySlug === 'gift-collections') {
        secondaryCategories.push('gift-collection');
    }
    const matchedCol = collections.find((c)=>c.productIds.includes(p.id));
    const staticMatch = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PRODUCTS"].find((s)=>s.slug === p.slug);
    const activePrice = p.salePrice !== null && p.salePrice > 0 && p.salePrice < p.price ? p.salePrice : p.price;
    const oldPrice = p.salePrice !== null && p.salePrice > 0 && p.salePrice < p.price ? p.price : undefined;
    const badge = p.newArrival ? 'New' : p.onSale && oldPrice ? 'Sale' : p.bestSeller ? 'Hot' : undefined;
    const sizeOptions = p.sizes.length > 0 ? p.sizes : p.variations.map((v)=>v.size).filter(Boolean);
    const purityOptions = p.colors.length > 0 ? p.colors : p.variations.map((v)=>v.color).filter(Boolean);
    return {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: categorySlug,
        categoryId: matchedCat?.id,
        categoryLabel: p.category,
        secondaryCategories,
        collection: matchedCol?.slug ?? staticMatch?.collection ?? 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: p.material.toLowerCase().includes('pearl') ? 'Pearl' : p.material.toLowerCase().includes('kundan') ? 'Polki & Kundan' : p.material.toLowerCase().includes('zircon') ? 'Diamond & Gemstone' : '22K Gold',
        pricePkr: activePrice,
        oldPricePkr: oldPrice,
        price: activePrice,
        discountPrice: oldPrice ? activePrice : null,
        rating: staticMatch?.rating ?? 4.9,
        reviewCount: staticMatch?.reviewCount ?? Math.max(12, Math.round(p.soldCount / 18)),
        releaseOrder: Date.parse(p.createdAt) || 20,
        salesRank: p.soldCount,
        image: p.images[0] ?? staticMatch?.image ?? '/images/gold_jhumka_earrings_1796227151935.jpg',
        gallery: p.images.length > 0 ? p.images : staticMatch?.gallery ?? [],
        images: p.images,
        sku: p.sku,
        stock: p.stock,
        material: p.material || p.variations[0]?.material || '22K Gold-Plated Alloy',
        weight: staticMatch?.weight ?? '20.0 g',
        weightGrams: staticMatch?.weightGrams ?? '20.0 g',
        purityOptions: purityOptions.length > 0 ? purityOptions : [
            'Champagne Gold'
        ],
        sizeOptions: sizeOptions.length > 0 ? sizeOptions : [
            'Standard'
        ],
        shortDescription: p.description.length > 110 ? `${p.description.slice(0, 107)}...` : p.description,
        description: p.description,
        craftsmanshipNotes: staticMatch?.craftsmanshipNotes ?? [
            `Crafted in ${p.material || 'signature champagne gold finish'}`,
            'Anti-tarnish protective seal for humid Pakistani weather',
            'Arrives in a ribboned keepsake gift box'
        ],
        featured: p.featured,
        isFeatured: p.isFeatured ?? false,
        isBestSeller: p.bestSeller,
        isNewArrival: p.newArrival,
        inStock: p.stock > 0,
        isActive: p.status === 'Published',
        tag: p.tags[0],
        badge,
        createdAt: p.createdAt
    };
}
function adminCollectionToCollectionInfo(col) {
    const staticFallback = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLLECTIONS"].find((s)=>s.slug === col.slug);
    return {
        slug: col.slug,
        title: col.name,
        subtitle: col.subtitle,
        description: col.description || staticFallback?.description || col.subtitle,
        image: col.image,
        pieceCount: col.productIds.length
    };
}
function adminReviewToReviewItem(rev) {
    return {
        id: rev.id,
        productId: rev.productId,
        customerName: rev.customerName,
        city: rev.city,
        purchasedItem: rev.productName,
        rating: rev.rating,
        quote: rev.comment,
        date: rev.date,
        isApproved: rev.status === 'Approved'
    };
}
function getPublishedStoreProducts(snapshot) {
    const activeCatNames = new Set(snapshot.categories.filter((c)=>c.isActive).map((c)=>c.name.toLowerCase()));
    return snapshot.products.filter((p)=>p.status === 'Published' && (activeCatNames.size === 0 || activeCatNames.has(p.category.toLowerCase()) || !snapshot.categories.some((c)=>c.name.toLowerCase() === p.category.toLowerCase()))).map((p)=>adminProductToStoreProduct(p, snapshot.categories, snapshot.collections));
}
function getApprovedReviews(snapshot) {
    const approvedAdmin = snapshot.reviews.filter((r)=>r.status === 'Approved').map(adminReviewToReviewItem);
    return approvedAdmin.length > 0 ? approvedAdmin : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CUSTOMER_REVIEWS"];
}
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0qumf2_k037dv._.js.map