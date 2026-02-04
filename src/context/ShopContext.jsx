import React, { createContext, useContext, useState, useEffect } from 'react';
import heroImage from '../assets/hero-perfume.png';
import featureImage from '../assets/feature-bottle.png';
import midnightRoseImage from '../assets/midnight-rose.png';
import oceanBreezeImage from '../assets/ocean-breeze.png';
import royalOudImage from '../assets/royal-oud.png';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

const initialProducts = [
    {
        id: 1,
        name: "Rose Mystique",
        description: "A dark, romantic blend of Bulgarian rose and oud.",
        price: 8500,
        image: midnightRoseImage,
        colors: ["#4a0404", "#000000", "#5e2c5c"]
    },
    {
        id: 2,
        name: "Crystal Garden",
        description: "Fresh floral notes with a hint of morning dew.",
        price: 6500,
        image: featureImage,
        colors: ["#e3f1f7", "#ffd1dc", "#e6ffe6"]
    },
    {
        id: 3,
        name: "Aurum & Fumo",
        description: "Rich amber musk with vanilla undertones.",
        price: 12000,
        image: heroImage,
        colors: ["#bf9b30", "#8a5a00", "#4a3b00"]
    },
    {
        id: 4,
        name: "Aqua Citrus",
        description: "A refreshing burst of ocean breeze and zesty lemon.",
        price: 5500,
        image: oceanBreezeImage,
        colors: ["#00bcd4", "#e0f7fa", "#b2ebf2"]
    },
    {
        id: 5,
        name: "Royal Oud",
        description: "A masculine masterpiece of aged oud and leather.",
        price: 15000,
        image: royalOudImage,
        colors: ["#3e2723", "#d7ccc8", "#5d4037"]
    }
];

export const ShopProvider = ({ children }) => {
    const [products, setProducts] = useState(() => {
        const savedProducts = localStorage.getItem('products');
        return savedProducts ? JSON.parse(savedProducts) : initialProducts;
    });

    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCart(prevCart => prevCart.map(item => {
            if (item.id === productId) {
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        }));
    };

    const clearCart = () => setCart([]);

    const addProduct = (newProduct) => {
        setProducts([...products, { ...newProduct, id: Date.now() }]);
    };

    const updateProduct = (updatedProduct) => {
        setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    };

    const deleteProduct = (productId) => {
        setProducts(products.filter(p => p.id !== productId));
    };

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <ShopContext.Provider value={{
            products,
            cart,
            isCartOpen,
            setIsCartOpen,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            total,
            cartCount,
            addProduct,
            updateProduct,
            deleteProduct
        }}>
            {children}
        </ShopContext.Provider>
    );
};
