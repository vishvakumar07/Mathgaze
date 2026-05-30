import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Star, Sparkles, Music } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const Level1 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [targetNumber, setTargetNumber] = useState(3);
    const [options, setOptions] = useState([]);
    const [isCorrect, setIsCorrect] = useState(null);
    const [usedNumbers, setUsedNumbers] = useState([]);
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

        
        let target;
        const available = [1, 2, 3, 4, 5].filter(n => !usedNumbers.includes(n));

        if (available.length === 0) {
            
            setUsedNumbers([]);
            target = Math.floor(Math.random() * 5) + 1;
        } else {
            target = available[Math.floor(Math.random() * available.length)];
        }

        setTargetNumber(target);
        setUsedNumbers(prev => [...prev, target].slice(-3)); 
        setIsCorrect(null);

        
        const opts = [target];
        while (opts.length < 4) {
            const random = Math.floor(Math.random() * 5) + 1;
            if (!opts.includes(random)) {
                opts.push(random);
            }
        }

        setOptions(shuffle(opts));
    };

    const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);

    const handleAnswer = (selectedNumber) => {
        if (selectedNumber === targetNumber) {
            setIsCorrect(true);
            setShowSuccess(true);
            playSuccess();
            if (navigator.vibrate) navigator.vibrate(50);
            if (addPoints) addPoints(10);

            try {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#FFD700', '#FF69B4', '#00CED1']
                });
            } catch (e) { console.error(e); }

            setScore(s => s + 1);

            
            setTimeout(() => setShowSuccess(false), 1500);

            if (questionNumber >= MAX_QUESTIONS) {
                setTimeout(() => setCompleted(true), 1200);
            } else {
                setQuestionNumber(q => q + 1);
                setTimeout(generateRound, 1200);
            }
        } else {
            setIsCorrect(false);
            playError();
            if (navigator.vibrate) navigator.vibrate(200);
            setTimeout(() => setIsCorrect(null), 800);
        }
    };

    const handleRestart = () => {
        setScore(0);
        setQuestionNumber(1);
        setUsedNumbers([]);
        setCompleted(false);
        generateRound();
    };

    if (completed) {
        return (
            <LevelContainer
                levelId={1}
                title="Touch & Count"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={1}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    return (
        <LevelContainer
            levelId={1}
            title="Touch & Count"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 flex flex-col items-center justify-center px-4 py-4 overflow-hidden">

                {/* Floating musical notes - fewer and faster */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {[...Array(4)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-2xl md:text-3xl opacity-15"
                            initial={{ y: '100%', x: `${i * 20 + 10}%` }}
                            animate={{ y: '-20%' }}
                            transition={{
                                duration: 4 + i,
                                repeat: Infinity,
                                ease: "linear",
                                delay: i * 0.8
                            }}
                        >
                            🎵
                        </motion.div>
                    ))}
                </div>

                {/* Instruction Panel - Compact */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 md:px-6 md:py-4 shadow-xl border-2 border-white/50 z-10 mb-4"
                >
                    <div className="flex items-center justify-center gap-2">
                        <Music className="w-6 h-6 md:w-8 md:h-8 text-purple-500" />
                        <h2 className="text-2xl md:text-3xl font-black text-gray-800" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                            Find the Number!
                        </h2>
                    </div>
                </motion.div>

                {/* Target Display - Compact dancing number */}
                <motion.div
                    key={targetNumber}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, type: "spring", bounce: 0.5 }}
                    className="relative mb-6"
                >
                    <div className="text-[8rem] md:text-[10rem] lg:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 drop-shadow-2xl leading-none">
                        {targetNumber}
                    </div>

                    {/* Compact sparkles */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-4 -right-4 md:-top-6 md:-right-6"
                    >
                        <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-yellow-400 fill-yellow-400" />
                    </motion.div>
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6"
                    >
                        <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-pink-400 fill-pink-400" />
                    </motion.div>
                </motion.div>

                {/* Options Grid - More compact */}
                <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-md w-full px-4">
                    {options.map((number, index) => (
                        <motion.button
                            key={`${number}-${index}`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: index * 0.05, duration: 0.2 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleAnswer(number)}
                            disabled={isCorrect !== null}
                            className={`
                                relative h-24 md:h-28 lg:h-32 rounded-2xl font-black text-4xl md:text-5xl lg:text-6xl
                                shadow-xl border-4 transition-all duration-200
                                ${isCorrect === true && number === targetNumber
                                    ? 'bg-gradient-to-br from-green-400 to-green-600 border-green-300 scale-105'
                                    : isCorrect === false && number === targetNumber
                                        ? 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-300'
                                        : 'bg-gradient-to-br from-orange-400 to-pink-500 border-white/50 hover:border-white'
                                }
                                text-white
                            `}
                        >
                            <span className="relative z-10">{number}</span>

                            {/* Success checkmark */}
                            {isCorrect === true && number === targetNumber && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-2 right-2 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center"
                                >
                                    <span className="text-xl md:text-2xl">✓</span>
                                </motion.div>
                            )}
                        </motion.button>
                    ))}
                </div>

                {/* Success Animation - Faster */}
                <AnimatePresence>
                    {isCorrect === true && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
                        >
                            <div className="text-[6rem] md:text-[8rem]">🎉</div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level1;
