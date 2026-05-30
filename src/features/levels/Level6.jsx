import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Snowflake, CloudSnow } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const Level6 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [equation, setEquation] = useState({ total: 5, remove: 2, result: 3 });
    const [snowballs, setSnowballs] = useState([]);
    const [removedCount, setRemovedCount] = useState(0);
    const [completed, setCompleted] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const addPoints = useUserStore(state => state.addPoints);

    useEffect(() => {
        generateRound();
    }, []);

    const generateRound = () => {
        if (questionNumber > MAX_QUESTIONS) {
            setCompleted(true);
            return;
        }

        const total = Math.floor(Math.random() * 6) + 4;
        const remove = Math.floor(Math.random() * (total - 1)) + 1;

        setEquation({ total, remove, result: total - remove });
        setRemovedCount(0);
        setSnowballs(Array.from({ length: total }).map((_, i) => ({ id: i, visible: true })));
    };

    const handleSnowballTap = (id) => {
        setSnowballs(prev => prev.map(s => s.id === id ? { ...s, visible: false } : s));
        if (navigator.vibrate) navigator.vibrate(20);

        setRemovedCount(prev => {
            const newCount = prev + 1;
            checkAnswer(newCount);
            return newCount;
        });
    };

    const checkAnswer = (removed) => {
        if (removed === equation.remove) {
            setTimeout(() => {
                setShowSuccess(true);
                playSuccess();
                if (addPoints) addPoints(10);
                try {
                    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ['#ffffff', '#a5f3fc'] });
                } catch (e) { console.error(e); }
                setScore(s => s + 1);

                
                setTimeout(() => setShowSuccess(false), 1500);

                if (questionNumber >= MAX_QUESTIONS) {
                    setTimeout(() => setCompleted(true), 1000);
                } else {
                    setQuestionNumber(q => q + 1);
                    setTimeout(generateRound, 2000);
                }
            }, 500);
        } else if (removed > equation.remove) {
            setTimeout(() => {
                playError();
                if (navigator.vibrate) navigator.vibrate(200);
                generateRound();
            }, 500);
        }
    };

    const handleRestart = () => {
        setScore(0);
        setQuestionNumber(1);
        setCompleted(false);
        generateRound();
    };

    if (completed) {
        return (
            <LevelContainer
                levelId={6}
                title="Subtraction Snowland"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={6}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!snowballs || snowballs.length === 0) return null;

    return (
        <LevelContainer
            levelId={6}
            title="Subtraction Snowland"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-gradient-to-b from-slate-300 to-slate-100 overflow-hidden flex flex-col items-center">

                <div className="mt-12 bg-white/50 backdrop-blur-md px-8 md:px-12 py-4 md:py-6 rounded-full border-4 border-white/80 shadow-xl z-20">
                    <h2 className="text-2xl md:text-4xl font-bold text-slate-700">
                        Melt <span className="text-4xl md:text-6xl text-blue-500">{equation.remove}</span> Snowballs!
                    </h2>
                    <p className="text-lg md:text-xl text-center mt-2 text-gray-900 font-bold">
                        {equation.total} - {equation.remove} = ?
                    </p>
                </div>

                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-white/60 animate-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 80}%`,
                                animationDuration: `${Math.random() * 5 + 5}s`,
                                fontSize: `${Math.random() * 2 + 1}rem`
                            }}
                        >❄</div>
                    ))}
                </div>

                <div className="absolute bottom-10 left-10 text-[6rem] md:text-[8rem] z-10">🐧</div>

                <div className="flex-1 w-full flex flex-wrap content-center justify-center gap-6 md:gap-8 px-10 pb-20 z-20">
                    <AnimatePresence>
                        {snowballs.map((ball) => (
                            ball.visible && (
                                <motion.button
                                    key={ball.id}
                                    exit={{ scale: 0, opacity: 0 }}
                                    onClick={() => handleSnowballTap(ball.id)}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.1)] border-4 border-blue-50 flex items-center justify-center relative group"
                                >
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-100 to-transparent opacity-50" />
                                    <CloudSnow className="w-10 h-10 md:w-12 md:h-12 text-blue-200 group-hover:text-blue-400 transition-colors" />
                                </motion.button>
                            )
                        ))}
                    </AnimatePresence>
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level6;
