import React from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../../../store/userStore';
import { User, UserCheck } from 'lucide-react';

const GenderStep = () => {
    const { setGender, setOnboardingStatus } = useUserStore();

    const handleSelect = (gender) => {
        setGender(gender);
        setTimeout(() => {
            setOnboardingStatus('DOB');
        }, 300); // Small delay for animation
    };

    const GenderOption = ({ label, value, color }) => (
        <motion.button
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSelect(value)}
            className={`flex flex-col items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-2xl glass-card border-none hover:shadow-[0_0_30px_${color}] transition-shadow bg-gradient-to-b from-white/10 to-transparent`}
            style={{ boxShadow: `0 0 0 2px ${color}40` }}
        >
            <div className={`p-4 rounded-full mb-3 bg-${color} text-white`} style={{ backgroundColor: color }}>
                <User size={32} />
            </div>
            <span className="text-xl font-bold">{label}</span>
        </motion.button>
    );

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center"
        >
            <h2 className="text-4xl font-bold mb-12 text-white text-center">Select your character</h2>

            <div className="flex flex-wrap gap-6 justify-center">
                <GenderOption label="Boy" value="Male" color="#3B82F6" />
                <GenderOption label="Girl" value="Female" color="#EC4899" />
                <GenderOption label="Other" value="Other" color="#10B981" />
            </div>
        </motion.div>
    );
};

export default GenderStep;
