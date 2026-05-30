import React, { useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import LevelMap from './components/LevelMap';
import { motion } from 'framer-motion';
import TimeLimitModal from '../../components/TimeLimitModal';

const DashboardContainer = () => {
    const { user, startTimer, timerExpired } = useUserStore();

    useEffect(() => {
        
        startTimer();
    }, [startTimer]);

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Welcome & Stats Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-center mb-12"
            >
                <div>
                    <h1 className="text-4xl font-bold">
                        Hi, <span className="text-math-orange">{user.name || 'Explorer'}</span>!
                    </h1>
                    <p className="text-glass-white mt-2">Ready to conquer the galaxy?</p>
                </div>

                <div className="glass-card px-8 py-4 mt-6 md:mt-0 flex gap-8">
                    <div className="text-center">
                        <span className="block text-2xl font-bold text-math-pink">0</span>
                        <span className="text-sm text-white/60">Stars</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-2xl font-bold text-math-purple">{user.points || 0}</span>
                        <span className="text-sm text-white/60">Points</span>
                    </div>
                </div>
            </motion.div>

            {/* Level Map */}
            <LevelMap />

            {/* Timer Limit Modal */}
            {timerExpired && <TimeLimitModal />}
        </div>
    );
};

export default DashboardContainer;
