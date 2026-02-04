import React from 'react';
import { motion } from 'framer-motion';
import Features from '../components/Features';

const Collections = () => {
    return (
        <div className="pt-24 min-h-screen bg-black text-white">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto px-6 mb-12 text-center"
            >
                <span className="text-pink-500 font-medium tracking-wide uppercase">Shop All</span>
                <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6">Our Full Collection</h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Explore our exclusive range of handcrafted fragrances. Each bottle is a masterpiece, designed to evoke emotion and memory.
                </p>
            </motion.div>

            {/* Reusing the Features component which renders the product grid map from Context */}
            <Features />
        </div>
    );
};

export default Collections;
