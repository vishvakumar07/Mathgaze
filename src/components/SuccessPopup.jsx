import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const SuccessPopup = ({ show, message }) => {
    const messages = [
        "Awesome! 🎉",
        "Great Job! ⭐",
        "Perfect! 💫",
        "Amazing! 🌟",
        "Excellent! 🎊",
        "Fantastic! ✨",
        "Brilliant! 💪",
        "Well Done! 🏆"
    ];

    const displayMessage = message || messages[Math.floor(Math.random() * messages.length)];

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", damping: 15, stiffness: 300 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                >
                    <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 text-white px-8 py-4 rounded-full shadow-2xl border-4 border-white/30">
                        <motion.p
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            className="text-2xl md:text-3xl font-black text-center"
                            style={{ fontFamily: "'Fredoka', sans-serif" }}
                        >
                            {displayMessage}
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SuccessPopup;
