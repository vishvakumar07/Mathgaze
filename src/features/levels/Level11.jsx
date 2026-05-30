import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Fish, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import { playSuccess, playError, playLevelComplete } from '../../utils/sounds';
import SuccessPopup from '../../components/SuccessPopup';

const MAX_QUESTIONS = 15;

const Level11 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [sequence, setSequence] = useState([]);
    const [userSequence, setUserSequence] = useState([]);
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

        const start = Math.floor(Math.random() * 5) + 1;
        const step = Math.floor(Math.random() * 2) + 1;
        const seq = [start, start + step, start + (2 * step)];
        setSequence(seq);
        setUserSequence([]);
    };

    const handleBridgePiece = (val) => {
        if (!sequence || sequence.length < 2) return;

        const correct = sequence[2] + (sequence[1] - sequence[0]);

        if (val === correct) {
            setShowSuccess(true);
            playSuccess();
            if (addPoints) addPoints(10);
            try {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
            } catch (e) { console.error(e); }
            setScore(s => s + 1);

            
            setTimeout(() => setShowSuccess(false), 1500);

            if (questionNumber >= MAX_QUESTIONS) {
                playLevelComplete();
                setTimeout(() => setCompleted(true), 2000);
            } else {
                setQuestionNumber(q => q + 1);
                setTimeout(generateRound, 2000);
            }
        } else {
            playError();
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
                levelId={11}
                title="Logic Lagoon"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={11}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!sequence || sequence.length === 0) return null;

    return (
        <LevelContainer
            levelId={11}
            title="Logic Lagoon"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-cyan-200 overflow-hidden flex flex-col items-center pt-10 px-4">

                <div className="absolute inset-0 z-0">
                    <Fish className="absolute top-1/2 left-10 w-10 h-10 md:w-12 md:h-12 text-cyan-600 animate-float" />
                    <Fish className="absolute bottom-1/4 right-20 w-6 h-6 md:w-8 md:h-8 text-cyan-700 animate-pulse-slow" />
                </div>

                <h2 className="text-2xl md:text-4xl font-bold text-cyan-900 z-10 mb-8 md:mb-12">🧩 What Comes Next in the Pattern?</h2>

                <div className="flex gap-3 md:gap-4 z-10 mb-12 md:mb-20">
                    {sequence.map((num, i) => (
                        <div key={i} className="w-20 h-20 md:w-24 md:h-24 bg-stone-300 rounded-xl flex items-center justify-center text-3xl md:text-4xl font-bold text-stone-700 shadow-lg border-b-8 border-stone-400">
                            {num}
                        </div>
                    ))}
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-stone-300/50 rounded-xl border-4 border-dashed border-stone-400 flex items-center justify-center text-2xl md:text-3xl">
                        ?
                    </div>
                </div>

                <div className="flex gap-4 md:gap-8 z-10">
                    {(() => {
                        const correct = sequence[2] + (sequence[1] - sequence[0]);
                        const opts = [correct, correct + 1, correct - 1].sort(() => Math.random() - 0.5);
                        return opts.map((opt, i) => (
                            <motion.button
                                key={i}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleBridgePiece(opt)}
                                className="w-24 h-10 md:w-32 md:h-12 bg-amber-700 rounded-lg flex items-center justify-center text-white font-bold text-xl md:text-2xl shadow-xl hover:bg-amber-600"
                            >
                                {opt}
                            </motion.button>
                        ));
                    })()}
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level11;
