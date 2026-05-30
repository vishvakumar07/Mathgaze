import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Plus, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const Level5 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [equation, setEquation] = useState({ a: 1, b: 1, sum: 2 });
    const [options, setOptions] = useState([]);
    const [monkeyState, setMonkeyState] = useState('idle');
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

        const a = Math.floor(Math.random() * 6);
        const b = Math.floor(Math.random() * 5);
        const sum = a + b;
        setEquation({ a, b, sum });

        const opts = [sum];
        while (opts.length < 3) {
            const r = Math.floor(Math.random() * 11);
            if (!opts.includes(r)) opts.push(r);
        }
        setOptions(opts.sort(() => Math.random() - 0.5));
        setMonkeyState('idle');
    };

    const handleAnswer = (val) => {
        if (val === equation.sum) {
            setShowSuccess(true);
            playSuccess();
            if (navigator.vibrate) navigator.vibrate(50);
            if (addPoints) addPoints(10);
            setMonkeyState('jumping');

            try {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ['#FCD34D', '#166534'] });
            } catch (e) { console.error(e); }

            setScore(s => s + 1);

            
            setTimeout(() => setShowSuccess(false), 1500);

            if (questionNumber >= MAX_QUESTIONS) {
                setTimeout(() => setCompleted(true), 2000);
            } else {
                setQuestionNumber(q => q + 1);
                setTimeout(generateRound, 2000);
            }
        } else {
            playError();
            if (navigator.vibrate) navigator.vibrate(200);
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
                levelId={5}
                title="Addition Jungle"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={5}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!options || options.length === 0) return null;

    return (
        <LevelContainer
            levelId={5}
            title="Addition Jungle"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-green-900 overflow-hidden flex flex-col items-center">
                <div className="absolute top-0 left-10 h-64 w-2 bg-green-700" />
                <div className="absolute top-0 right-20 h-48 w-2 bg-green-700" />
                <div className="absolute top-0 left-1/2 h-32 w-4 bg-green-800" />

                <motion.div
                    initial={{ y: -200 }}
                    animate={{ y: 0 }}
                    className="mt-24 bg-amber-100 border-8 border-amber-900 rounded-3xl p-6 md:p-8 shadow-2xl z-10 rotate-1"
                >
                    <div className="flex items-center gap-4 md:gap-6 text-4xl md:text-6xl font-black text-amber-900">
                        <span>{equation.a}</span>
                        <span className="text-green-600">+</span>
                        <span>{equation.b}</span>
                        <span>=</span>
                        <div className="w-16 h-16 md:w-24 md:h-24 border-b-4 border-amber-900/50 flex items-center justify-center text-gray-400">?</div>
                    </div>
                </motion.div>

                <div className="flex-1 flex items-end justify-center pb-32">
                    <motion.div
                        animate={monkeyState === 'jumping' ? { y: [-20, -150, 0] } : { y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-[8rem] md:text-[10rem]"
                    >
                        🐵
                    </motion.div>
                </div>

                <div className="absolute bottom-10 w-full flex justify-center gap-4 md:gap-8 px-4 z-20">
                    {options.map((opt, i) => {
                        const gradients = [
                            'from-yellow-400 via-yellow-500 to-amber-600',
                            'from-green-400 via-green-500 to-emerald-600',
                            'from-orange-400 via-orange-500 to-red-500'
                        ];
                        return (
                            <motion.button
                                key={i}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{
                                    scale: 1,
                                    opacity: 1,
                                    y: [0, -10, 0]
                                }}
                                transition={{
                                    scale: { duration: 0.5, delay: i * 0.1 },
                                    opacity: { duration: 0.5, delay: i * 0.1 },
                                    y: { duration: 2, delay: i * 0.5, repeat: Infinity, ease: "easeInOut" }
                                }}
                                onClick={() => handleAnswer(opt)}
                                className={`bg-gradient-to-br ${gradients[i]} w-20 h-20 md:w-28 md:h-28 rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center border-4 border-white/30`}
                            >
                                <span className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
                                    {opt}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level5;
