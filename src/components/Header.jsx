import React, { useState } from 'react';
import { Menu, User, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GameTimer from './GameTimer';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigate = (path) => {
        window.location.href = path;
        setIsMenuOpen(false);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-space-blue/80 backdrop-blur-md border-b border-white/10"
            >
                {/* Left: Logo */}
                <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
                    <h1 className="text-4xl md:text-5xl text-white drop-shadow-lg tracking-wide">
                        Mathgaze<span className="text-math-pink">.org</span>
                    </h1>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-4">
                    <GameTimer />
                    <button onClick={() => navigate('/profile')} className="p-3 hover:bg-glass-white rounded-full transition-colors" title="Profile">
                        <User className="w-10 h-10 text-white" />
                    </button>
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="p-3 bg-math-orange rounded-2xl hover:scale-105 transition-transform shadow-lg"
                        title="Menu"
                    >
                        <Menu className="w-10 h-10 text-white" />
                    </button>
                </div>
            </motion.header>

            {/* Sidebar Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}>
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 top-0 h-full w-80 md:w-96 bg-space-blue border-l border-white/20 p-8 shadow-2xl flex flex-col gap-6"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-4xl font-bold">Menu</h2>
                                <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20">
                                    <X className="w-8 h-8" />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-4">
                                <button onClick={() => navigate('/home')} className="text-3xl text-left hover:text-math-pink py-4 border-b border-white/10">Home</button>
                                <button onClick={() => navigate('/dashboard')} className="text-3xl text-left hover:text-math-pink py-4 border-b border-white/10">Dashboard</button>
                                <button onClick={() => navigate('/profile')} className="text-3xl text-left hover:text-math-pink py-4 border-b border-white/10">Profile</button>
                                <button onClick={() => navigate('/progress')} className="text-3xl text-left hover:text-math-pink py-4 border-b border-white/10">Progress</button>

                                <div className="mt-4">
                                    <div className="text-xl text-white/40 uppercase tracking-widest mb-4">Game Levels</div>
                                    <div className="flex flex-col gap-2 max-h-[calc(100vh-400px)] overflow-y-auto pr-2 custom-scrollbar">
                                        {[...Array(12)].map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => navigate(`/level/${i + 1}`)}
                                                className="text-lg leading-none text-left hover:text-math-orange py-2 px-4 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-between group"
                                            >
                                                <span>Level {i + 1}</span>
                                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </nav>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
