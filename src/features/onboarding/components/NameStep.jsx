import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../../../store/userStore';
import { ArrowRight } from 'lucide-react';

const NameStep = () => {
    const [nameInput, setNameInput] = useState('');
    const { setName, setOnboardingStatus } = useUserStore();

    const handleNext = () => {
        if (nameInput.trim()) {
            setName(nameInput);
            setOnboardingStatus('GENDER');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="glass-card p-12 flex flex-col items-center w-full max-w-lg"
        >
            <h2 className="text-4xl font-bold mb-8 text-white">What's your name?</h2>

            <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name..."
                className="w-full bg-black/30 border-2 border-glass-border rounded-xl px-6 py-4 text-2xl text-white placeholder-white/30 focus:outline-none focus:border-math-pink mb-8 text-center"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
            />

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                disabled={!nameInput.trim()}
                className="flex items-center gap-3 px-8 py-3 bg-math-pink text-white text-xl font-bold rounded-full shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Next <ArrowRight />
            </motion.button>
        </motion.div>
    );
};

export default NameStep;
