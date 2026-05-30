import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Circle, Square, Star, Triangle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const SHAPES = [
    { id: 'circle', icon: Circle, color: 'text-blue-400' },
    { id: 'square', icon: Square, color: 'text-red-400' },
    { id: 'star', icon: Star, color: 'text-yellow-400' },
    { id: 'triangle', icon: Triangle, color: 'text-green-400' },
];

const Level7 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [pattern, setPattern] = useState([]);
    const [options, setOptions] = useState([]);
    const [missingIndex, setMissingIndex] = useState(3);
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

        const type = Math.random() > 0.5 ? 'ABAB' : 'ABC';
        const s1 = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        let s2 = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        while (s2 === s1) s2 = SHAPES[Math.floor(Math.random() * SHAPES.length)];

        let seq = [];
        if (type === 'ABAB') {
            seq = [s1, s2, s1, s2, s1];
            setMissingIndex(4);
        } else {
            const s3 = SHAPES[Math.floor(Math.random() * SHAPES.length)];
            seq = [s1, s2, s3, s1, s2];
            setMissingIndex(4);
        }

        setPattern(seq);

        const correct = seq[4];
        const distractors = SHAPES.filter(s => s.id !== correct.id).slice(0, 2);
        setOptions([correct, ...distractors].sort(() => Math.random() - 0.5));
    };

    const handleSelect = (shape) => {
        if (!pattern || !pattern[missingIndex]) return;

        if (shape.id === pattern[missingIndex].id) {
            setShowSuccess(true);
            playSuccess();
            if (navigator.vibrate) navigator.vibrate(50);
            if (addPoints) addPoints(10);
            try {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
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
                levelId={7}
                title="Pattern Planet"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={7}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!pattern || pattern.length === 0 || !options) return null;

    return (
        <LevelContainer
            levelId={7}
            title="Pattern Planet"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-slate-900 overflow-hidden flex flex-col items-center pt-12 md:pt-20">
                <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-purple-800 opacity-50 blur-xl animate-pulse-slow" />
                <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-blue-900 opacity-50 blur-xl animate-pulse-slow delay-100" />

                <h2 className="text-2xl md:text-4xl font-bold mb-8 md:mb-12 flex items-center gap-4 px-4 text-center">
                    Complete the Pattern <span className="text-4xl md:text-6xl animate-bounce">🚀</span>
                </h2>

                <div className="flex items-center justify-center gap-3 md:gap-6 bg-white/5 p-4 md:p-8 rounded-full border border-white/10 backdrop-blur-md mb-12 md:mb-20">
                    {pattern.slice(0, missingIndex).map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.2 }}
                            className="w-16 h-16 md:w-24 md:h-24 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/20"
                        >
                            <s.icon className={`w-8 h-8 md:w-12 md:h-12 ${s.color}`} />
                        </motion.div>
                    ))}

                    <div className="w-16 h-16 md:w-24 md:h-24 bg-black/40 rounded-full border-4 border-dashed border-white/30 flex items-center justify-center animate-pulse">
                        <span className="text-2xl md:text-4xl text-white/20">?</span>
                    </div>
                </div>

                <div className="flex gap-4 md:gap-8 px-4">
                    {options.map((opt, i) => (
                        <motion.button
                            key={i}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleSelect(opt)}
                            className="w-24 h-24 md:w-32 md:h-32 bg-indigo-600 rounded-2xl shadow-lg border-b-8 border-indigo-900 flex items-center justify-center hover:bg-indigo-500 transition-colors"
                        >
                            <opt.icon className={`w-12 h-12 md:w-16 md:h-16 text-white`} />
                        </motion.button>
                    ))}
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level7;
