import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { playClick } from '../utils/sounds';

const HomePage = () => {
    const navigate = useNavigate();
    const { user, stars, points } = useUserStore();

    const handlePlayMath = () => {
        playClick();
        navigate('/dashboard');
    };

    const handleFeedbackClick = () => {
        playClick();
        navigate('/feedback');
    };

    return (
        <div className="relative w-full min-h-screen overflow-y-auto">{/* Changed from overflow-hidden to overflow-y-auto */}
            {/* Background Image */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(/images/hero-background.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                {/* Overlay for better text readability (optional) */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20"></div>
            </div>

            {/* Header/Navigation */}
            <motion.header
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative z-20 flex justify-between items-center px-6 md:px-12 py-6"
            >
                {/* Logo/Brand */}
                <div className="flex items-center gap-3">
                    <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center text-2xl font-black"
                    >
                        🧮
                    </motion.div>
                    <h1 className="text-2xl md:text-3xl font-black text-white">
                        MathGaze
                    </h1>
                </div>

                {/* User Info */}
                {user.name && (
                    <div className="flex items-center gap-3">
                        {/* Stars Display */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
                            className="flex items-center gap-2 bg-yellow-500/20 backdrop-blur-md px-4 py-2 rounded-full border-2 border-yellow-400/50"
                        >
                            <span className="text-2xl">⭐</span>
                            <span className="text-white font-bold">{stars || 0}</span>
                        </motion.div>

                        {/* Points Display */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.25, type: 'spring', bounce: 0.5 }}
                            className="flex items-center gap-2 bg-purple-500/20 backdrop-blur-md px-4 py-2 rounded-full border-2 border-purple-400/50"
                        >
                            <span className="text-2xl">💎</span>
                            <span className="text-white font-bold">{points || 0}</span>
                        </motion.div>

                        {/* User Avatar */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3, type: 'spring', bounce: 0.5 }}
                            className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border-2 border-white/20"
                        >
                            <span className="text-3xl">{user.avatar?.emoji || '👤'}</span>
                            <span className="text-white font-bold hidden md:block">{user.name}</span>
                        </motion.div>
                    </div>
                )}
            </motion.header>

            {/* Main Content */}
            <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-120px)]">

                {/* Left Side - Text Content */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 text-left mb-12 lg:mb-0"
                >
                    {/* Title */}
                    <motion.h2
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black mb-6"
                    >
                        <span className="text-math-orange block" style={{
                            fontFamily: "'Fredoka', sans-serif",
                            textShadow: '4px 4px 0px rgba(0,0,0,0.2)'
                        }}>
                            Thinky
                        </span>
                        <span className="text-white block" style={{
                            fontFamily: "'Fredoka', sans-serif",
                            textShadow: '4px 4px 0px rgba(0,0,0,0.2)'
                        }}>
                            Games!
                        </span>
                    </motion.h2>

                    {/* CTA Button */}
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6, type: 'spring', bounce: 0.5 }}
                        whileHover={{ scale: 1.1, rotate: 2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handlePlayMath}
                        className="px-10 py-5 md:px-12 md:py-6 bg-math-orange hover:bg-orange-600 text-white text-2xl md:text-3xl font-black rounded-full shadow-[0_8px_0px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_0px_rgba(0,0,0,0.3)] hover:translate-y-1 transition-all"
                        style={{
                            fontFamily: "'Fredoka', sans-serif"
                        }}
                    >
                        Play Math
                    </motion.button>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-white text-lg md:text-xl mt-6 font-medium"
                    >
                        Free to play, no ads.
                    </motion.p>
                </motion.div>

                {/* Right Side - Character Image */}
                <motion.div
                    initial={{ x: 100, opacity: 0, scale: 0.8 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex-1 flex justify-center items-center"
                >
                    <motion.img
                        animate={{
                            y: [0, -20, 0],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        src="/images/hero-characters.png"
                        alt="Math Characters"
                        className="w-full max-w-md lg:max-w-lg xl:max-w-xl drop-shadow-2xl"
                    />
                </motion.div>
            </div>

            {/* Feedback Section */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10 container mx-auto px-6 md:px-12 pb-20 mt-20"
            >
                <div className="glass-card p-8 md:p-12 text-center max-w-3xl mx-auto">
                    <motion.div
                        animate={{
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                        }}
                        className="text-6xl mb-6"
                    >
                        💬
                    </motion.div>

                    <motion.h3
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl font-black mb-4"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                        <span className="text-math-orange">We'd Love </span>
                        <span className="text-math-pink">Your Feedback!</span>
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-white/80 text-lg md:text-xl mb-8"
                    >
                        Help us make MathGaze even more amazing! Share your thoughts, ideas, or just say hi! 🌟
                    </motion.p>

                    <motion.button
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, type: 'spring', bounce: 0.5 }}
                        whileHover={{ scale: 1.1, rotate: 2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleFeedbackClick}
                        className="px-10 py-5 md:px-12 md:py-6 bg-gradient-to-r from-math-pink to-math-purple hover:from-math-purple hover:to-math-pink text-white text-2xl md:text-3xl font-black rounded-full shadow-[0_8px_0px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_0px_rgba(0,0,0,0.3)] hover:translate-y-1 transition-all"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                        Give Feedback 💌
                    </motion.button>
                </div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
                animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1]
                }}
                transition={{
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute bottom-10 left-10 w-16 h-16 rounded-full bg-math-pink/30 blur-xl"
            />
            <motion.div
                animate={{
                    rotate: -360,
                    scale: [1, 1.3, 1]
                }}
                transition={{
                    rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                    scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute top-20 right-20 w-24 h-24 rounded-full bg-math-purple/30 blur-xl"
            />
        </div>
    );
};

export default HomePage;
