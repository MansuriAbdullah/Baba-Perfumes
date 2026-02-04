import React from 'react';
import { motion } from 'framer-motion';

const ingredients = [
    {
        name: "Oud (Agarwood)",
        origin: "Assam, India",
        desc: "Known as 'liquid gold', our oud is sourced from the deep forests of Assam, aged for over 20 years to achieve its rich, woody, and complex aroma.",
        // Pexels: Dark wood texture
        image: "https://images.pexels.com/photos/129731/pexels-photo-129731.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Bulgarian Rose",
        origin: "Kazanlak, Bulgaria",
        desc: "Hand-picked before dawn to preserve the morning dew, these petals offer an intensely sweet and spicy floral note.",
        // Pexels: Deep red rose
        image: "https://images.pexels.com/photos/39517/rose-flower-blossom-bloom-39517.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Ambergris",
        origin: "Oceanic Sourcing",
        desc: "A rare and precious fixative that adds a marine, sweet, and earthy depth, enhancing the longevity of our fragrances.",
        // Pexels: Ocean rock/texture
        image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Saffron",
        origin: "Kashmir, India",
        desc: "The world's most expensive spice creates a leather-like, hay-like, and earthy accord that spells luxury.",
        // Pexels: Red spices (Saffron lookalike)
        image: "https://images.pexels.com/photos/2838586/pexels-photo-2838586.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
];

const Ingredients = () => {
    return (
        <div className="pt-24 min-h-screen bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="text-pink-500 font-medium tracking-wide uppercase">Purest Elements</span>
                    <h1 className="text-5xl font-bold mt-4 mb-6">Rare & Precious</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        We spare no expense in sourcing the finest raw materials. Our commitment to quality begins at the source.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {ingredients.map((ing, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative overflow-hidden bg-white/5 border border-white/10 rounded-2xl group hover:border-pink-500/30 transition-colors h-80"
                        >
                            <img
                                src={ing.image}
                                alt={ing.name}
                                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-110 transform"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://images.pexels.com/photos/3374205/pexels-photo-3374205.jpeg?auto=compress&cs=tinysrgb&w=600'; // Fallback abstract
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                            <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                                <h3 className="text-3xl font-bold mb-1">{ing.name}</h3>
                                <span className="text-pink-500 text-sm font-medium mb-3 block opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">{ing.origin}</span>
                                <p className="text-gray-300 text-sm leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    {ing.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Ingredients;
