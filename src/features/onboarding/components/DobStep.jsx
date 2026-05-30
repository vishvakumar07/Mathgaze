import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../../../store/userStore';
import { Play, Sparkles } from 'lucide-react';

const DobStep = () => {
    const [date, setDate] = useState('');
    const [age, setAge] = useState(null);
    const { setDob, setOnboardingStatus, user } = useUserStore();

    useEffect(() => {
        if (date) {
            const birthDate = new Date(date);
            const today = new Date();
            let calculatedAge = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                calculatedAge--;
            }
            setAge(calculatedAge);
        } else {
            setAge(null);
        }
    }, [date]);

    const handlePlay = () => {
        if (date && age !== null) {
            setDob(date);
            setTimeout(() => {
                setOnboardingStatus('AVATAR');
            }, 300);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="glass-card p-10 flex flex-col items-center w-full max-w-lg"
        >
            <h2 className="text-4xl font-bold mb-8 text-center">When is your birthday?</h2>

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-black/30 border-2 border-glass-border rounded-xl px-6 py-4 text-2xl text-white placeholder-white/30 focus:outline-none focus:border-math-orange mb-8 text-center color-scheme-dark"
            />

            {age !== null && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 text-center"
                >
                    <p className="text-xl text-glass-white">You are</p>
                    <p className="text-6xl font-bold text-math-orange drop-shadow-lg">{age}</p>
                    <p className="text-xl text-glass-white">years young!</p>
                </motion.div>
            )}

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePlay}
                disabled={!date}
                className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-math-orange to-math-pink text-white text-2xl font-bold rounded-full shadow-[0_0_20px_rgba(236,72,153,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Sparkles className="w-6 h-6 animate-spin-slow" />
                Continue
                <Play className="fill-current" />
            </motion.button>
        </motion.div>
    );
};

export default DobStep;
