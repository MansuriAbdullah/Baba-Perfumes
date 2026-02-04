import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send, MapPin, Phone, User } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold tracking-tighter text-white">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                                BABA
                            </span>{' '}
                            PERFUMES
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Crafting memories through scent. Join us on a journey of olfactory elegance.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <User size={18} className="text-pink-600 mt-1 min-w-[18px]" />
                                <span>Kaif Shaikh</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-pink-600 mt-1 min-w-[18px]" />
                                <span>Opp. Dastangali Jamalpur, Nadiyawad, Ahmedabad - 1</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-pink-600 min-w-[18px]" />
                                <span>+91 98258 25585</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-green-500 min-w-[18px]" />
                                <span>+91 83479 04622 (WhatsApp)</span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Explore</h4>
                        <ul className="space-y-3">
                            {['Collections', 'About Us', 'Journal', 'Admin Login'].map((item) => (
                                <li key={item}>
                                    <a href={item === 'Admin Login' ? '/admin' : '#'} className="text-gray-400 hover:text-pink-500 transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Stay Connected</h4>
                        <div className="flex bg-white/5 border border-white/10 rounded-lg p-1 mb-6">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="bg-transparent flex-1 px-4 py-2 text-white outline-none placeholder:text-gray-600 text-sm"
                            />
                            <button className="p-2 bg-pink-600 rounded-md text-white hover:bg-pink-700 transition-colors">
                                <Send size={16} />
                            </button>
                        </div>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Baba Perfumes. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Designed with ❤️ for Kaif Shaikh</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
