import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Moon, Star } from 'lucide-react';

const TimeLimitModal = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
            {/* Animated stars */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-yellow-300"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                            scale: 0,
                            opacity: 0
                        }}
                        animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                        }}
                    >
                        ✨
                    </motion.div>
                ))}
            </div>

            {/* Main content */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.8, bounce: 0.5 }}
                className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-12 max-w-2xl w-full mx-4 border-4 border-white/20 shadow-2xl text-center"
            >
                {/* Moon icon */}
                <motion.div
                    animate={{
                        rotate: [0, 10, -10, 0],
                        y: [0, -10, 0]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="flex justify-center mb-6"
                >
                    <Moon className="w-24 h-24 text-yellow-200 fill-yellow-200" />
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-5xl md:text-6xl font-black text-white mb-6"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                    Time's Up! 🌟
                </motion.h1>

                {/* Message */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-2xl md:text-3xl text-white/90 mb-4"
                >
                    Today's Learning Time is Over!
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-xl md:text-2xl text-white/80 mb-8"
                >
                    Great job! You've been learning for 45 minutes. 🎉
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="text-2xl md:text-3xl font-bold text-yellow-300 mb-8"
                >
                    Let's meet tomorrow! 💫
                </motion.p>

                {/* Button */}
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.1, type: "spring", bounce: 0.5 }}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/home')}
                    className="px-12 py-5 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white text-2xl font-black rounded-full shadow-[0_8px_0px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_0px_rgba(0,0,0,0.3)] hover:translate-y-1 transition-all"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                    Back to Home 🏠
                </motion.button>

                {/* Decorative stars */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-8 -left-8"
                >
                    <Star className="w-16 h-16 text-yellow-400 fill-yellow-400" />
                </motion.div>
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-8 -right-8"
                >
                    <Star className="w-20 h-20 text-pink-400 fill-pink-400" />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default TimeLimitModal;
