import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { playClick, playSuccess } from '../utils/sounds';

const FeedbackPage = () => {
    const navigate = useNavigate();
    const { user } = useUserStore();
    const [formData, setFormData] = useState({
        name: user.name || '',
        email: '',
        rating: 0,
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleRating = (rating) => {
        playClick();
        setFormData(prev => ({ ...prev, rating }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.message.trim()) {
            newErrors.message = 'Please share your feedback';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            playSuccess();
            console.log('Feedback submitted:', formData);
            
            setSubmitted(true);
            setTimeout(() => {
                navigate('/home');
            }, 2500);
        }
    };

    return (
        <div className="relative w-full min-h-screen overflow-hidden">
            {/* Background with gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-space-blue via-math-purple/20 to-deep-space">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,58,242,0.1)_0%,transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,140,66,0.1)_0%,transparent_50%)]"></div>
            </div>

            {/* Animated stars background */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                    }}
                />
            ))}

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 py-12 max-w-2xl">
                {/* Header */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            playClick();
                            navigate('/home');
                        }}
                        className="mb-6 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border-2 border-white/20 text-white font-bold hover:bg-white/20 transition-all"
                    >
                        ← Back to Home
                    </motion.button>

                    <motion.h1
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
                        className="text-5xl md:text-6xl font-black mb-4"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                        <span className="text-math-orange">We'd Love </span>
                        <span className="text-math-pink">Your Feedback!</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-white/80 text-lg"
                    >
                        Help us make MathGaze even better! 🌟
                    </motion.p>
                </motion.div>

                <AnimatePresence mode="wait">
                    {!submitted ? (
                        <motion.form
                            key="form"
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -50, opacity: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            onSubmit={handleSubmit}
                            className="glass-card p-8 space-y-6"
                        >
                            {/* Name Field */}
                            <div>
                                <label className="block text-white font-bold mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-math-orange transition-colors"
                                    placeholder="Your name"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label className="block text-white font-bold mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border-2 ${errors.email ? 'border-red-500' : 'border-white/20'
                                        } text-white placeholder-white/50 focus:outline-none focus:border-math-orange transition-colors`}
                                    placeholder="your.email@example.com"
                                />
                                {errors.email && (
                                    <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* Rating */}
                            <div>
                                <label className="block text-white font-bold mb-3">
                                    How much do you like MathGaze?
                                </label>
                                <div className="flex gap-3 justify-center">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <motion.button
                                            key={star}
                                            type="button"
                                            whileHover={{ scale: 1.2, rotate: 10 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => handleRating(star)}
                                            className="text-5xl transition-all"
                                        >
                                            {formData.rating >= star ? '⭐' : '☆'}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Message Field */}
                            <div>
                                <label className="block text-white font-bold mb-2">
                                    Your Feedback *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border-2 ${errors.message ? 'border-red-500' : 'border-white/20'
                                        } text-white placeholder-white/50 focus:outline-none focus:border-math-orange transition-colors resize-none`}
                                    placeholder="Tell us what you think..."
                                />
                                {errors.message && (
                                    <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full px-8 py-4 bg-gradient-to-r from-math-orange to-math-pink text-white text-xl font-black rounded-full shadow-[0_8px_0px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_0px_rgba(0,0,0,0.3)] hover:translate-y-1 transition-all"
                                style={{ fontFamily: "'Fredoka', sans-serif" }}
                            >
                                Send Feedback 🚀
                            </motion.button>
                        </motion.form>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: 'spring', bounce: 0.5 }}
                            className="glass-card p-12 text-center"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 10, -10, 0],
                                }}
                                transition={{
                                    duration: 0.5,
                                    repeat: 2,
                                }}
                                className="text-8xl mb-6"
                            >
                                🎉
                            </motion.div>
                            <h2 className="text-4xl font-black text-math-orange mb-4">
                                Thank You!
                            </h2>
                            <p className="text-white text-xl">
                                Your feedback helps us make MathGaze amazing!
                            </p>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="text-white/60 mt-4"
                            >
                                Redirecting you to home...
                            </motion.p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default FeedbackPage;
