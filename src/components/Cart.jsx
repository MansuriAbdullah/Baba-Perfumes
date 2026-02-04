import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Cart = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, total } = useShop();

    const handleCheckout = () => {
        const phoneNumber = "918347904622";
        const message = `Hello Kaif Shaikh, I want to place an order at Baba Perfumes.\n\n*Order Details:*\n${cart.map(item => `- ${item.name} (x${item.quantity}): ₹${(item.price * item.quantity).toLocaleString()}`).join('\n')}\n\n*Total:* ₹${total.toLocaleString()}\n\nPlease confirm my order.`;

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-stone-900 border-l border-white/10 z-[70] flex flex-col shadow-2xl"
                    >
                        <div className="p-6 border-b border-white/10 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                <ShoppingBag className="text-pink-500" /> Cart
                            </h2>
                            <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {cart.length === 0 ? (
                                <div className="text-center text-gray-400 mt-10">
                                    <p>Your cart is empty.</p>
                                    <button onClick={() => setIsCartOpen(false)} className="mt-4 text-pink-500 hover:text-pink-400 underline">
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold text-white">{item.name}</h3>
                                                <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-400">
                                                    <X size={16} />
                                                </button>
                                            </div>
                                            <p className="text-pink-400 font-medium">₹{item.price.toLocaleString()}</p>

                                            <div className="flex items-center gap-3 mt-3">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white/10 rounded">
                                                    <Minus size={14} className="text-gray-300" />
                                                </button>
                                                <span className="text-white font-medium w-4 text-center">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white/10 rounded">
                                                    <Plus size={14} className="text-gray-300" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-black/20">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-400">Total</span>
                                    <span className="text-2xl font-bold text-white">₹{total.toLocaleString()}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/20 transition-all active:scale-[0.98]"
                                >
                                    Checkout on WhatsApp
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
