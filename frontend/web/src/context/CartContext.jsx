"use client";
import React, { createContext, useContext, useState, useCallback, } from "react";
import { useT } from "./I18nContext";
// ============================================================
// CONTEXT
// ============================================================
const CartContext = createContext(undefined);
// ============================================================
// PROVIDER
// ============================================================
export function CartProvider({ children }) {
    // CartProvider được bọc bên trong I18nProvider (xem app/layout.tsx) nên gọi được
    const t = useT();
    const [cartItems, setCartItems] = useState([]);
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const addToCart = useCallback((product, quantity = 1) => {
        setCartItems((prev) => {
            // Nếu giỏ đang có hàng và seller khác nhau → báo lỗi, không thêm
            if (prev.length > 0) {
                const currentSellerId = prev[0].sellerId?._id ?? prev[0].sellerId;
                const newSellerId = product.sellerId?._id ?? product.sellerId;
                if (currentSellerId !== newSellerId) {
                    alert(t("shop.singleShopOnly"));
                    return prev; // Không thêm
                }
            }
            // Logic thêm bình thường...
            const existing = prev.find((i) => i._id === product._id);
            if (existing) {
                return prev.map((i) => i._id === product._id
                    ? { ...i, quantity: Math.min(i.quantity + quantity, i.stock) }
                    : i);
            }
            return [...prev, { ...product, quantity }];
        });
        // `t` đổi khi người dùng chuyển ngôn ngữ → phải có trong deps
    }, [t]);
    const removeFromCart = useCallback((productId) => {
        setCartItems((prev) => prev.filter((i) => i._id !== productId));
    }, []);
    const updateQuantity = useCallback((productId, quantity) => {
        if (quantity <= 0) {
            setCartItems((prev) => prev.filter((i) => i._id !== productId));
            return;
        }
        setCartItems((prev) => prev.map((i) => i._id === productId
            ? { ...i, quantity: Math.min(quantity, i.stock) }
            : i));
    }, []);
    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);
    return (<CartContext.Provider value={{
            cartItems,
            cartCount,
            cartTotal,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
        }}>
      {children}
    </CartContext.Provider>);
}
// ============================================================
// HOOK
// ============================================================
export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx)
        throw new Error("useCart phải được dùng bên trong <CartProvider>");
    return ctx;
}
