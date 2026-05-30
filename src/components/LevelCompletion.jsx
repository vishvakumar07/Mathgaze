import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, Star, Home, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../store/userStore';

const LevelCompletion = ({ score, total, levelId, onRestart }) => {
    const navigate = useNavigate();
    const { addStars, updateLevelProgress } = useUserStore();
    const percentage = Math.round((score / total) * 100);

    useEffect(() => {
        // Big celebration confetti
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#FFD700', '#FFA500', '#FF69B4', '#00CED1', '#9370DB']
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#FFD700', '#FFA500', '#FF69B4', '#00CED1', '#9370DB']
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    const getStars = () => {
        if (percentage >= 90) return 3;
        if (percentage >= 70) return 2;
        return 1;
    };

    const stars = getStars();

    
    useEffect(() => {
        if (levelId && score !== undefined && total !== undefined) {
            addStars(stars);
            updateLevelProgress(levelId, score, total, stars);
        }
    }, []); 

    const getMessage = () => {
        if (percentage === 100) return "Perfect! You're a Math Star! ⭐";
        if (percentage >= 90) return "Amazing! Outstanding Work! 🎉";
        if (percentage >= 70) return "Great Job! Keep It Up! 🌟";
        return "Good Effort! Try Again! 💪";
    };

    return (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center z-50 px-4">
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.8, bounce: 0.5 }}
                className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 max-w-lg w-full border-4 border-white/20 shadow-2xl"
            >
                {/* Trophy Icon */}
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center mb-6"
                >
                    <div className="relative">
                        <Trophy className="w-24 h-24 md:w-32 md:h-32 text-yellow-400 fill-yellow-400" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="absolute -top-4 -right-4"
                        >
                            <Star className="w-12 h-12 text-yellow-300 fill-yellow-300" />
                        </motion.div>
                    </div>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-4xl md:text-5xl font-black text-center text-white mb-4"
                >
                    Level Complete!
                </motion.h1>

                {/* Message */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-xl md:text-2xl text-center text-blue-200 mb-8"
                >
                    {getMessage()}
                </motion.p>

                {/* Score Display */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7, type: "spring" }}
                    className="bg-white/20 rounded-2xl p-6 mb-6"
                >
                    <div className="text-center">
                        <p className="text-white/80 text-lg mb-2">Your Score</p>
                        <p className="text-6xl md:text-7xl font-black text-yellow-400">
                            {score}/{total}
                        </p>
                        <p className="text-3xl md:text-4xl font-bold text-green-300 mt-2">
                            {percentage}%
                        </p>
                    </div>
                </motion.div>

                {/* Star Rating */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex justify-center gap-4 mb-8"
                >
                    {[1, 2, 3].map((index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                        >
                            <Star
                                className={`w-12 h-12 md:w-16 md:h-16 ${index <= stars
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-500 fill-gray-500'
                                    }`}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-lg"
                    >
                        <Home className="w-6 h-6" />
                        Dashboard
                    </button>
                    <button
                        onClick={onRestart}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-lg"
                    >
                        <RotateCcw className="w-6 h-6" />
                        Play Again
                    </button>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default LevelCompletion;
