import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (course) => {
        setCart((prev) => (prev.some((item) => item.id === course.id) ? prev : [...prev, course]));
    };

    const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

    const clearCart = () => setCart([]);

    const value = useMemo(
        () => ({ cart, addToCart, removeFromCart, clearCart }),
        [cart]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
