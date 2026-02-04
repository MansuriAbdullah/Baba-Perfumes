import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Features = () => {
    const { products, addToCart } = useShop();
    const [activeColor, setActiveColor] = useState({});

    const handleColorClick = (productId, color) => {
        setActiveColor(prev => ({ ...prev, [productId]: color }));
    }

    return (
        <section id="collections" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-pink-500 font-medium tracking-wide uppercase">Exquisite Collection</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4">Curated for You</h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-pink-500/50 transition-colors flex flex-col"
                        >
                            {/* Product Image */}
                            <div className="h-80 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=Perfume' }} // Fallback
                                />
                                <button className="absolute top-4 right-4 z-20 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:text-pink-500 transition-colors border border-white/10">
                                    <Heart size={20} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold">{product.name}</h3>
                                    <span className="text-xl font-medium text-pink-400">₹{product.price.toLocaleString()}</span>
                                </div>
                                <p className="text-gray-400 text-sm mb-4 flex-1">{product.description}</p>

                                {/* Color Selection */}
                                {product.colors && product.colors.length > 0 && (
                                    <div className="flex items-center space-x-3 mb-6">
                                        <span className="text-xs text-gray-500 uppercase tracking-widest">Select Shade</span>
                                        <div className="flex space-x-2">
                                            {product.colors.map(color => (
                                                <button
                                                    key={color}
                                                    onClick={() => handleColorClick(product.id, color)}
                                                    className={`w-6 h-6 rounded-full border-2 transition-transform ${(activeColor[product.id] || product.colors[0]) === color ? 'border-white scale-110' : 'border-transparent hover:scale-105'
                                                        }`}
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-full py-3 bg-white text-black font-bold rounded-xl flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors group-hover:bg-pink-500 group-hover:text-white active:scale-95"
                                >
                                    <ShoppingCart size={18} />
                                    <span>Add to Cart</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
