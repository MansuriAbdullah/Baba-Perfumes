import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroImage from '../assets/hero-perfume.png'; // Fallback image

const VideoSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section ref={sectionRef} className="relative h-[80vh] overflow-hidden flex items-center justify-center bg-black">
            {/* Background Video/Animation Container */}
            <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%]">
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    poster={heroImage} // Poster if video fails
                    src="https://cdn.pixabay.com/video/2019/02/09/21268-316275816_large.mp4"
                />
                {/* Alternative if video fails completely, the poster will show. 
                     The Pixabay link is direct MP4, standard and reliable. */}
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-20 text-center max-w-4xl px-6"
            >
                <motion.h2
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
                >
                    Essence of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200">
                        Pure Elegance
                    </span>
                </motion.h2>
                <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl text-gray-200 font-light"
                >
                    Witness the artistry of liquid gold. Crafted for those who dare to shine.
                </motion.p>
            </motion.div>
        </section>
    );
};

export default VideoSection;
