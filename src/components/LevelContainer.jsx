import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { ArrowLeft, RefreshCw, Star, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import TimeLimitModal from './TimeLimitModal';

const LevelContainer = ({
    levelId,
    title,
    score = 0,
    total = 5,
    accuracy = 100,
    questionNumber = null,
    onRestart,
    children
}) => {
    const navigate = useNavigate();
    const points = useUserStore(s => s.points);
    const timerExpired = useUserStore(s => s.timerExpired);

    return (
        <div className="h-screen w-full relative flex flex-col bg-space-blue text-white overflow-hidden">
            {/* HUD Header */}
            <header className="shrink-0 w-full p-2 md:p-3 flex justify-between items-center z-50 bg-gradient-to-b from-black/50 to-transparent">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center">
                    <h2 className="text-base md:text-lg font-bold text-math-orange uppercase tracking-widest">Level {levelId}</h2>
                    <p className="text-xs text-white/60 hidden md:block">{title}</p>
                </div>

                <div className="flex gap-2 items-center">
                    {/* Question Counter - Top Right */}
                    {questionNumber !== null && (
                        <div className="bg-math-purple/80 backdrop-blur-md px-2 md:px-3 py-1 rounded-full border-2 border-white/20">
                            <span className="text-xs md:text-sm font-bold text-white">
                                {questionNumber}/{total}
                            </span>
                        </div>
                    )}

                    <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 text-yellow-400 font-bold text-base md:text-lg">
                            {score}/{total} <Star className="w-4 h-4 fill-current" />
                        </div>
                        <span className="text-[10px] md:text-xs font-mono text-green-400">{points} pts</span>
                    </div>

                    <button
                        onClick={onRestart}
                        className="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
                    >
                        <RefreshCw className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                </div>
            </header>

            {/* Game Content Area - Full remaining height */}
            <main className="flex-1 w-full overflow-auto">
                {children}
            </main>

            {/* Timer Limit Modal */}
            {timerExpired && <TimeLimitModal />}
        </div>
    );
};

export default LevelContainer;
