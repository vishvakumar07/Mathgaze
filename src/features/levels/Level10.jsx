import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Settings, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const Level10 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [targetFraction, setTargetFraction] = useState({ label: '1/2', val: 0.5 });
    const [currentFill, setCurrentFill] = useState(0);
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

        const types = [
            { label: '1/2', val: 0.5 },
            { label: '1/4', val: 0.25 },
            { label: '3/4', val: 0.75 },
            { label: 'Full', val: 1.0 }
        ];
        const t = types[Math.floor(Math.random() * types.length)];
        setTargetFraction(t);
        setCurrentFill(0);
    };

    const addPiece = (amount) => {
        if (navigator.vibrate) navigator.vibrate(20);
        setCurrentFill(prev => {
            const next = prev + amount;
            if (next > 1.0) return 0;
            return next;
        });
    };

    const checkMachine = () => {
        if (Math.abs(currentFill - targetFraction.val) < 0.01) {
            setShowSuccess(true);
            playSuccess();
            if (addPoints) addPoints(10);
            try {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ['#60A5FA'] });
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
                levelId={10}
                title="Fraction Factory"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={10}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    return (
        <LevelContainer
            levelId={10}
            title="Fraction Factory"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-slate-800 overflow-hidden flex flex-col items-center pt-8 px-4">

                <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl text-slate-300 font-bold">Fill the Tank: <span className="text-4xl md:text-5xl text-blue-400">{targetFraction.label}</span></h2>
                </div>

                <div className="relative w-40 h-56 md:w-48 md:h-64 border-4 border-slate-500 bg-slate-900 rounded-lg overflow-hidden mb-12">
                    <motion.div
                        className="absolute bottom-0 w-full bg-blue-500 opacity-80"
                        animate={{ height: `${currentFill * 100}%` }}
                        transition={{ type: "spring", bounce: 0.2 }}
                    />
                    <div className="absolute top-1/2 w-full h-0.5 bg-white/20 border-t border-dashed" />
                    <div className="absolute top-1/4 w-full h-0.5 bg-white/10" />
                    <div className="absolute top-3/4 w-full h-0.5 bg-white/10" />
                </div>

                <div className="flex gap-4 md:gap-8 mb-8">
                    <button
                        onClick={() => addPiece(0.25)}
                        className="p-4 md:p-6 bg-slate-700 rounded-xl border border-slate-600 hover:bg-slate-600 active:scale-95"
                    >
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500 rounded-full" />
                        <span className="block mt-2 font-bold text-lg md:text-xl">+ 1/4</span>
                    </button>

                    <button
                        onClick={() => addPiece(0.5)}
                        className="p-4 md:p-6 bg-slate-700 rounded-xl border border-slate-600 hover:bg-slate-600 active:scale-95"
                    >
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500 rounded-full" />
                        <span className="block mt-2 font-bold text-lg md:text-xl">+ 1/2</span>
                    </button>
                </div>

                <button
                    onClick={checkMachine}
                    className="w-56 md:w-64 py-3 md:py-4 bg-orange-500 rounded-full text-xl md:text-2xl font-bold flex items-center justify-center gap-4 hover:bg-orange-400 shadow-lg shadow-orange-500/50"
                >
                    <Zap className="fill-current" />
                    ACTIVATE
                </button>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level10;
