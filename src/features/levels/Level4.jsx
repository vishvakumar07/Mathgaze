import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Box, Gem, Anchor } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const COLORS = [
    { id: 'red', bg: 'bg-red-500', text: 'text-red-500', ring: 'ring-red-400' },
    { id: 'blue', bg: 'bg-blue-500', text: 'text-blue-500', ring: 'ring-blue-400' },
    { id: 'green', bg: 'bg-green-500', text: 'text-green-500', ring: 'ring-green-400' }
];

const Level4 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [chests, setChests] = useState([]);
    const [currentGem, setCurrentGem] = useState(null);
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

        
        const newChests = COLORS.map((color, i) => ({
            id: color.id,
            color: color,
            number: Math.floor(Math.random() * 9) + 1,
            x: 20 + (i * 30), 
            isOpen: false
        }));

        setChests(newChests);

        
        const target = newChests[Math.floor(Math.random() * newChests.length)];
        setCurrentGem({
            color: target.color,
            number: target.number,
            targetId: target.id
        });
    };

    const handleChestTap = (chest) => {
        if (!currentGem) return;

        if (chest.number === currentGem.number && chest.color.id === currentGem.color.id) {
            
            setShowSuccess(true);
            playSuccess();
            if (navigator.vibrate) navigator.vibrate(50);
            if (addPoints) addPoints(10);

            setChests(prev => prev.map(c => c.id === chest.id ? { ...c, isOpen: true } : c));
            try {
                confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            } catch (e) { console.error(e); }

            
            setTimeout(() => setShowSuccess(false), 1500);

            setTimeout(() => {
                setScore(s => s + 1);
                if (questionNumber >= MAX_QUESTIONS) {
                    setCompleted(true);
                } else {
                    setQuestionNumber(q => q + 1);
                    generateRound();
                }
            }, 1000);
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
                levelId={4}
                title="Color Code Cove"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={4}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!currentGem || chests.length === 0) return null;

    return (
        <LevelContainer
            levelId={4}
            title="Color Code Cove"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-cyan-900 overflow-hidden">
                {/* Background Waves */}
                <div className="absolute bottom-0 w-[200%] h-64 bg-cyan-600 rounded-[50%] blur-xl opacity-60 animate-[spin_10s_linear_infinite]" style={{ transformOrigin: '50% 50%' }} />

                {/* Instruction / Current Gem */}
                <div className="absolute top-8 w-full flex flex-col items-center z-10">
                    <div className="bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex flex-col items-center">
                        <h2 className="text-2xl text-cyan-200 mb-4 font-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Find:</h2>
                        {currentGem && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className={`w-24 h-24 ${currentGem.color.bg} rounded-full flex items-center justify-center shadow-[0_0_30px_currentColor] border-4 border-white`}
                            >
                                <span className="text-5xl font-black text-white drop-shadow-md">{currentGem.number}</span>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Chests */}
                <div className="absolute bottom-1/4 w-full flex justify-center gap-4 md:gap-12 px-4 z-20">
                    {chests.map((chest) => (
                        <motion.button
                            key={chest.id}
                            onClick={() => handleChestTap(chest)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex flex-col items-center"
                        >
                            <div className="relative">
                                {/* Chest Graphic */}
                                <div className={`w-28 h-20 md:w-32 md:h-24 bg-amber-800 rounded-xl border-4 ${chest.isOpen ? 'border-amber-400' : 'border-amber-950'} flex items-center justify-center relative overflow-hidden shadow-2xl`}>
                                    <div className="absolute inset-0 bg-black/20" /> {/* Texture */}
                                    <div className={`w-full h-1/2 absolute top-0 border-b-4 border-black/30 ${chest.isOpen ? 'origin-top -rotate-45' : ''} transition-transform duration-300 bg-amber-700`} />

                                    {/* Number on Chest */}
                                    <span className={`text-4xl md:text-5xl font-black ${chest.color.text} relative z-10 drop-shadow-md mt-4`}>
                                        {chest.number}
                                    </span>
                                </div>
                                <div className={`w-36 h-4 bg-black/40 rounded-[50%] blur-sm mt-2`} />
                            </div>
                        </motion.button>
                    ))}
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level4;
