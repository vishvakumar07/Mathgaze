import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../store/userStore';

const GameTimer = () => {
    const { getRemainingTime, checkTimerExpiry } = useUserStore();
    const [remainingTime, setRemainingTime] = useState(getRemainingTime());
    const [isLowTime, setIsLowTime] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const remaining = getRemainingTime();
            setRemainingTime(remaining);

            
            setIsLowTime(remaining > 0 && remaining < 5 * 60 * 1000);

            
            checkTimerExpiry();
        }, 1000);

        return () => clearInterval(interval);
    }, [getRemainingTime, checkTimerExpiry]);

    const formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    if (remainingTime === 0) {
        return null;
    }

    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border-2 ${isLowTime
                    ? 'bg-red-500/20 border-red-400 animate-pulse'
                    : 'bg-white/10 border-white/20'
                }`}
        >
            <motion.span
                animate={isLowTime ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.5, repeat: isLowTime ? Infinity : 0, repeatDelay: 2 }}
                className="text-2xl"
            >
                ⏱️
            </motion.span>
            <span
                className={`font-bold text-lg ${isLowTime ? 'text-red-200' : 'text-white'
                    }`}
            >
                {formatTime(remainingTime)}
            </span>
        </motion.div>
    );
};

export default GameTimer;
