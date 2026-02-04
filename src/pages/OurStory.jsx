import React from 'react';
import { motion } from 'framer-motion';
import storyImage from '../assets/our-story.png';

const OurStory = () => {
    return (
        <div className="pt-24 min-h-screen bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid md:grid-cols-2 gap-12 items-center mb-20"
                >
                    <div>
                        <span className="text-pink-500 font-medium tracking-wide uppercase">Heritage</span>
                        <h1 className="text-5xl font-bold mt-4 mb-6 leading-tight">A Legacy of <br /> Scent & Soul</h1>
                        <p className="text-gray-400 text-lg leading-relaxed mb-6">
                            Baba Perfumes began with a simple vision: to capture the essence of fleeting moments in a bottle. Founded by Kaif Shaikh, our journey started in the narrow, aromatic streets of Ahmedabad, where the art of perfumery is not just a business, but a tradition passed down through generations.
                        </p>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            We believe that a fragrance is more than just a pleasant smell—it's an identity, a memory, and a statement. We source the rarest ingredients from across the globe, blending them with precision and passion to create scents that are truly timeless.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 blur-2xl rounded-full" />
                        <img src={storyImage} alt="Perfume Laboratory" className="relative z-10 w-full rounded-2xl border border-white/10 shadow-2xl" />
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {[
                        { title: "Ethically Sourced", desc: "We ensure all our ingredients are sustainable and cruelty-free." },
                        { title: "Master Craftsmanship", desc: "Every bottle is hand-filled and inspected for perfection." },
                        { title: "Global Inspiration", desc: "Scents inspired by the world's most exotic locations." }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            className="p-8 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-gray-400">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OurStory;
