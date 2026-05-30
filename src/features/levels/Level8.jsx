import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Clock, Sun, Moon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const Level8 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [targetTime, setTargetTime] = useState({ hour: 3, minute: 0 });
    const [currentHour, setCurrentHour] = useState(12);
    const [isDay, setIsDay] = useState(true);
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

        const hour = Math.floor(Math.random() * 12) + 1;
        setTargetTime({ hour, minute: 0 });
        setCurrentHour(12);
        setIsDay(Math.random() > 0.5);
    };

    const handleHourChange = (delta) => {
        if (navigator.vibrate) navigator.vibrate(10);
        setCurrentHour(prev => {
            let next = prev + delta;
            if (next > 12) next = 1;
            if (next < 1) next = 12;
            return next;
        });
    };

    const checkTime = () => {
        if (currentHour === targetTime.hour) {
            setShowSuccess(true);
            playSuccess();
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
                levelId={8}
                title="Time Town"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={8}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    return (
        <LevelContainer
            levelId={8}
            title="Time Town"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className={`relative w-full h-full transition-colors duration-1000 ${isDay ? 'bg-sky-200' : 'bg-indigo-900'} overflow-hidden flex flex-col items-center pt-8`}>

                <div className="absolute top-10 right-10">
                    {isDay ? <Sun className="w-20 h-20 md:w-24 md:h-24 text-yellow-400 animate-spin-slow" /> : <Moon className="w-16 h-16 md:w-20 md:h-20 text-gray-200" />}
                </div>

                <h2 className={`text-2xl md:text-4xl font-bold mb-6 md:mb-8 px-4 text-center ${isDay ? 'text-sky-900' : 'text-white'}`}>
                    Set the Clock to: <span className="text-4xl md:text-6xl text-math-pink">{targetTime.hour}:00</span>
                </h2>

                <div className="relative w-64 h-64 md:w-80 md:h-80 bg-white rounded-full border-8 md:border-[12px] border-gray-800 shadow-2xl flex items-center justify-center">
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-lg md:text-xl font-bold text-gray-600"
                            style={{
                                transform: `rotate(${(i + 1) * 30}deg) translate(0, -110px) rotate(-${(i + 1) * 30}deg)`
                            }}
                        >
                            {i + 1}
                        </div>
                    ))}

                    <div className="absolute top-10 left-1/2 w-2 h-24 md:h-32 bg-gray-300 -translate-x-1/2 rounded-full" />

                    <motion.div
                        className="absolute w-3 h-20 md:h-24 bg-black rounded-full origin-bottom"
                        style={{ bottom: '50%', left: 'calc(50% - 6px)' }}
                        animate={{ rotate: currentHour * 30 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    />

                    <div className="absolute w-6 h-6 bg-red-500 rounded-full z-10" />
                </div>

                <div className="mt-8 md:mt-12 flex gap-6 md:gap-8 items-center">
                    <button
                        onClick={() => handleHourChange(-1)}
                        className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full text-4xl md:text-5xl flex items-center justify-center hover:bg-white/40 active:scale-95 font-bold"
                    >
                        -
                    </button>

                    <button
                        onClick={checkTime}
                        className="px-6 md:px-8 py-3 md:py-4 bg-green-500 rounded-full text-xl md:text-2xl font-bold text-white shadow-lg hover:scale-105 transition-transform"
                    >
                        Confirm
                    </button>

                    <button
                        onClick={() => handleHourChange(1)}
                        className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full text-4xl md:text-5xl flex items-center justify-center hover:bg-white/40 active:scale-95 font-bold"
                    >
                        +
                    </button>
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level8;
