import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Circle, Square, Triangle, Star, Heart, Hexagon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const SHAPES = [
    { id: 'circle', icon: Circle, name: 'Circle', color: 'from-blue-400 to-blue-600' },
    { id: 'square', icon: Square, name: 'Square', color: 'from-red-400 to-red-600' },
    { id: 'triangle', icon: Triangle, name: 'Triangle', color: 'from-green-400 to-green-600' },
    { id: 'star', icon: Star, name: 'Star', color: 'from-yellow-400 to-yellow-600' },
];

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const Level2 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [mode, setMode] = useState('shape'); 
    const [targetShape, setTargetShape] = useState(SHAPES[0]);
    const [targetNumber, setTargetNumber] = useState(5);
    const [floatingItems, setFloatingItems] = useState([]);
    const [captured, setCaptured] = useState(0);
    const [targetCount, setTargetCount] = useState(3);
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

        const newMode = Math.random() > 0.5 ? 'shape' : 'number';
        setMode(newMode);
        setCaptured(0);

        if (newMode === 'shape') {
            const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
            const count = Math.floor(Math.random() * 3) + 2; 
            setTargetShape(shape);
            setTargetCount(count);

            
            const items = [];
            for (let i = 0; i < count; i++) {
                items.push({ id: `correct-${i}`, type: 'shape', value: shape, isTarget: true });
            }
            
            for (let i = 0; i < 3; i++) {
                const distractor = SHAPES.find(s => s.id !== shape.id);
                items.push({ id: `wrong-${i}`, type: 'shape', value: distractor, isTarget: false });
            }
            setFloatingItems(shuffle(items));
        } else {
            const num = NUMBERS[Math.floor(Math.random() * 7) + 3]; 
            const count = Math.floor(Math.random() * 2) + 2; 
            setTargetNumber(num);
            setTargetCount(count);

            const items = [];
            for (let i = 0; i < count; i++) {
                items.push({ id: `correct-${i}`, type: 'number', value: num, isTarget: true });
            }
            for (let i = 0; i < 3; i++) {
                const distractor = NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
                if (distractor !== num) {
                    items.push({ id: `wrong-${i}`, type: 'number', value: distractor, isTarget: false });
                }
            }
            setFloatingItems(shuffle(items));
        }
    };

    const shuffle = (array) => {
        return array.sort(() => Math.random() - 0.5).map((item, i) => ({
            ...item,
            x: (i % 3) * 30 + 10,
            y: Math.floor(i / 3) * 35 + 15
        }));
    };

    const handleCapture = (item) => {
        if (!item.isTarget) {
            playError();
            if (navigator.vibrate) navigator.vibrate(200);
            return;
        }

        playSuccess();
        if (navigator.vibrate) navigator.vibrate(50);

        
        setFloatingItems(prev => prev.filter(i => i.id !== item.id));
        setCaptured(c => c + 1);

        
        if (captured + 1 >= targetCount) {
            setShowSuccess(true);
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
                levelId={2}
                title="Shape Hunt"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={2}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    return (
        <LevelContainer
            levelId={2}
            title="Shape Hunt"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-gradient-to-br from-purple-200 via-pink-200 to-orange-200 overflow-y-auto flex flex-col items-center px-4 py-6">

                {/* Instruction Panel */}
                <motion.div
                    key={mode}
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="w-full max-w-2xl bg-white/90 backdrop-blur-md rounded-3xl p-4 md:p-6 shadow-2xl border-4 border-white/50 relative z-10 shrink-0"
                >
                    <h2 className="text-2xl md:text-4xl font-black text-gray-800 text-center mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                        🔍 Find & Capture!
                    </h2>

                    {mode === 'shape' ? (
                        <div className="flex items-center justify-center gap-4">
                            <p className="text-xl md:text-2xl font-bold text-purple-700">
                                Catch all
                            </p>
                            <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${targetShape.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                                <targetShape.icon className="w-10 h-10 md:w-12 md:h-12 text-white" />
                            </div>
                            <p className="text-xl md:text-2xl font-bold text-purple-700">
                                {targetShape.name}s
                            </p>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-4">
                            <p className="text-xl md:text-2xl font-bold text-purple-700">
                                Catch all
                            </p>
                            <div className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500">
                                {targetNumber}
                            </div>
                            <p className="text-xl md:text-2xl font-bold text-purple-700">
                                numbers
                            </p>
                        </div>
                    )}
                </motion.div>

                {/* Progress */}
                <div className="my-4 shrink-0">
                    <div className="bg-white/80 backdrop-blur-md px-4 md:px-6 py-2 md:py-3 rounded-full shadow-lg">
                        <span className="text-xl md:text-2xl font-black text-gray-800">
                            Captured: <span className="text-green-500">{captured}</span>/{targetCount}
                        </span>
                    </div>
                </div>

                {/* Floating Items */}
                <div className="relative flex-1 w-full max-w-4xl">
                    <AnimatePresence>
                        {floatingItems.map((item, idx) => (
                            <motion.button
                                key={item.id}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                    scale: 1,
                                    opacity: 1,
                                    y: [0, -20, 0],
                                }}
                                exit={{
                                    scale: 0,
                                    opacity: 0,
                                    rotate: 360
                                }}
                                transition={{
                                    y: {
                                        duration: 2 + idx * 0.3,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    },
                                    exit: { duration: 0.5 }
                                }}
                                onClick={() => handleCapture(item)}
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.9 }}
                                className="absolute cursor-pointer"
                                style={{
                                    left: `${item.x}%`,
                                    top: `${item.y}%`
                                }}
                            >
                                {item.type === 'shape' ? (
                                    <div className={`w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br ${item.value.color} rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white/50 hover:border-white transition-all`}>
                                        <item.value.icon className="w-12 h-12 md:w-16 md:h-16 text-white" />
                                    </div>
                                ) : (
                                    <div className="w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/50 hover:border-white transition-all">
                                        <span className="text-4xl md:text-5xl font-black text-white">{item.value}</span>
                                    </div>
                                )}
                            </motion.button>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Scanning Effect */}
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                        style={{
                            animation: 'scan 3s linear infinite',
                        }}
                    />
                </motion.div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level2;
