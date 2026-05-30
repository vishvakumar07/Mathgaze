import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Coins, ShoppingCart, Tag } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const TOYS = [
    { id: 'bear', icon: '🧸', price: 5 },
    { id: 'car', icon: '🚗', price: 3 },
    { id: 'robot', icon: '🤖', price: 8 },
    { id: 'ball', icon: '⚽', price: 2 }
];

const Level9 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [targetItem, setTargetItem] = useState(TOYS[0]);
    const [currentCoins, setCurrentCoins] = useState(0);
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

        const item = TOYS[Math.floor(Math.random() * TOYS.length)];
        setTargetItem(item);
        setCurrentCoins(0);
    };

    const addCoin = (value) => {
        if (navigator.vibrate) navigator.vibrate(20);
        setCurrentCoins(c => c + value);
    };

    const handleBuy = () => {
        if (currentCoins === targetItem.price) {
            setShowSuccess(true);
            playSuccess();
            if (addPoints) addPoints(10);
            try {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ['#FFD700'] });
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
            setTimeout(() => setCurrentCoins(0), 500);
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
                levelId={9}
                title="Money Market"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={9}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    return (
        <LevelContainer
            levelId={9}
            title="Money Market"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-orange-50 overflow-hidden flex flex-col items-center pt-8 px-4">

                <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border-4 border-orange-200 flex flex-col items-center">
                    <div className="text-[6rem] md:text-[8rem] animate-bounce">{targetItem.icon}</div>
                    <div className="flex items-center gap-2 mt-4 bg-green-100 px-4 md:px-6 py-2 rounded-full border border-green-300">
                        <Tag className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                        <span className="text-2xl md:text-4xl font-black text-green-700">{targetItem.price} Coins</span>
                    </div>
                </div>

                <div className="mt-8 bg-gradient-to-r from-orange-100 to-amber-100 px-6 py-4 rounded-2xl shadow-lg">
                    <div className="text-2xl md:text-4xl font-bold flex items-center justify-center gap-4">
                        <span className="text-orange-700">You have:</span>
                        <span className={`text-4xl md:text-6xl ${currentCoins === targetItem.price ? 'text-green-500' : currentCoins > targetItem.price ? 'text-red-500' : 'text-orange-600'}`}>
                            {currentCoins}
                        </span>
                        <Coins className="w-8 h-8 md:w-10 md:h-10 text-yellow-500" />
                    </div>
                </div>

                <div className="mt-auto mb-10 flex gap-4 md:gap-6">
                    <button
                        onClick={() => addCoin(1)}
                        className="w-20 h-20 md:w-24 md:h-24 bg-yellow-400 rounded-full border-b-8 border-yellow-600 flex items-center justify-center text-2xl md:text-3xl font-bold text-yellow-900 shadow-xl active:translate-y-2 active:border-b-0"
                    >
                        1
                    </button>
                    <button
                        onClick={() => addCoin(5)}
                        className="w-24 h-24 md:w-28 md:h-28 bg-yellow-400 rounded-full border-b-8 border-yellow-600 flex items-center justify-center text-3xl md:text-4xl font-bold text-yellow-900 shadow-xl active:translate-y-2 active:border-b-0"
                    >
                        5
                    </button>
                </div>

                <button
                    onClick={handleBuy}
                    className="mb-8 w-56 md:w-64 py-3 md:py-4 bg-green-500 rounded-2xl text-2xl md:text-3xl font-bold text-white shadow-lg border-b-8 border-green-700 flex items-center justify-center gap-4 hover:bg-green-400 active:translate-y-2 active:border-b-0"
                >
                    <ShoppingCart className="w-6 h-6 md:w-8 md:h-8" />
                    BUY
                </button>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level9;
