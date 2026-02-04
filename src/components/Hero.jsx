import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroImage from '../assets/hero-perfume.png';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center bg-[#0a0a0a]">
            {/* ... Background Gradients ... */}
            {/* Same as before */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-900/20 blur-[120px] rounded-full" />
                <div className="absolute top-[20%] left-[30%] w-[30%] h-[30%] bg-pink-900/10 blur-[100px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-white space-y-8"
                >
                    <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
                        <Star className="text-yellow-400 w-4 h-4 fill-yellow-400" />
                        <span className="text-sm font-medium text-gray-300">New Collection 2026</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                        Discover the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400">
                            Scent of Luxury
                        </span>
                    </h1>

                    <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
                        Experience the art of fine perfumery. Each bottle tells a story of elegance,
                        passion, and timeless beauty. Handcrafted for the distinguished.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/collections')}
                            className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                        >
                            <span>View Collection</span>
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/our-story')}
                            className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-medium text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
                        >
                            Our Story
                        </motion.button>
                    </div>

                    <div className="flex items-center gap-8 pt-8 border-t border-white/10">
                        <div>
                            <p className="text-3xl font-bold text-white">50k+</p>
                            <p className="text-sm text-gray-400">Happy Customers</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">100%</p>
                            <p className="text-sm text-gray-400">Authentic</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">4.9</p>
                            <p className="text-sm text-gray-400">Rating</p>
                        </div>
                    </div>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center"
                >
                    {/* Decorative Circle */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

                    <motion.img
                        src={heroImage}
                        alt="Luxury Perfume"
                        className="relative z-10 w-full max-w-md drop-shadow-2xl"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 2, -2, 0],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
