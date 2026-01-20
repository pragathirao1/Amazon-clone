'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type Product = {
    id: number;
    name: string;
    price: number;
    image_url: string;
    rating: number;
};

type CartContextType = {
    items: Product[];
    addToCart: (product: Product) => void;
    removeFromCart: (index: number) => void;
    cartCount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<Product[]>([]);

    const addToCart = (product: Product) => {
        setItems((prev) => [...prev, product]);
    };

    const removeFromCart = (index: number) => {
        setItems((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, cartCount: items.length }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
