import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User } from 'lucide-react';

const articles = [
    {
        id: 1,
        title: "The Art of Layering Scents",
        excerpt: "Discover how to combine different perfumes to create a signature scent that is uniquely yours.",
        date: "Oct 12, 2025",
        author: "Kaif Shaikh",
        category: "Tips & Tricks",
        // Pexels: Perfume Bottles
        image: "https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 2,
        title: "Why Oud is Called Liquid Gold",
        excerpt: "Dive deep into the history and extraction process of one of the world's most expensive perfume ingredients.",
        date: "Sep 28, 2025",
        author: "Editorial Team",
        category: "Education",
        // Pexels: Gold liquid / oil
        image: "https://images.pexels.com/photos/1036881/pexels-photo-1036881.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 3,
        title: "Top 5 Fragrances for Winter",
        excerpt: "As the temperature drops, warm up with these cozy, spicy, and woody scents perfect for the season.",
        date: "Sep 15, 2025",
        author: "Kaif Shaikh",
        category: "Guides",
        // Pexels: Winter/Cozy/Spices
        image: "https://images.pexels.com/photos/166601/pexels-photo-166601.jpeg?auto=compress&cs=tinysrgb&w=800" // spices/anise
    }
];

const Journal = () => {
    return (
        <div className="pt-24 min-h-screen bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="text-pink-500 font-medium tracking-wide uppercase">The Olfactory Blog</span>
                    <h1 className="text-5xl font-bold mt-4 mb-6">Scent Journal</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Stories, guides, and insights from the world of fine perfumery.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {articles.map((article, idx) => (
                        <motion.article
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-colors group cursor-pointer flex flex-col"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://images.pexels.com/photos/1961791/pexels-photo-1961791.jpeg?auto=compress&cs=tinysrgb&w=600'; // Fallback
                                    }}
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                                    <span className="text-pink-500 font-bold uppercase">{article.category}</span>
                                    <span className="flex items-center gap-1"><Calendar size={12} /> {article.date}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-3 group-hover:text-pink-500 transition-colors">{article.title}</h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                                <div className="flex items-center gap-2 text-xs text-gray-500 mt-auto pt-4 border-t border-white/10">
                                    <User size={12} />
                                    <span>{article.author}</span>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Journal;
