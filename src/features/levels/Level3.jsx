import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Square, Triangle, Circle, Cat, Dog, Fish } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import { playSuccess, playError, playLevelComplete } from '../../utils/sounds';
import SuccessPopup from '../../components/SuccessPopup';

const MAX_QUESTIONS = 15;

const SHAPES = [
    { id: 'circle', icon: Circle, label: 'Circle', color: 'border-purple-400 bg-purple-100/30' },
    { id: 'square', icon: Square, label: 'Square', color: 'border-pink-400 bg-pink-100/30' },
    { id: 'triangle', icon: Triangle, label: 'Triangle', color: 'border-indigo-400 bg-indigo-100/30' }
];

const ANIMALS = [
    { id: 'lion', icon: Cat, shape: 'circle' },
    { id: 'fish', icon: Fish, shape: 'triangle' },
    { id: 'boxpuppy', icon: Dog, shape: 'square' }
];

const Level3 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [currentAnimal, setCurrentAnimal] = useState(null);
    const [key, setKey] = useState(0);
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
        const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
        setCurrentAnimal(animal);
        setKey(k => k + 1);
    };

    const handleDrop = (zoneId) => {
        if (!currentAnimal) return;

        if (zoneId === currentAnimal.shape) {
            // Success
            setShowSuccess(true);
            playSuccess();
            if (addPoints) addPoints(10);

            try {
                confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            } catch (e) { console.error(e); }

            setScore(s => s + 1);

            
            setTimeout(() => setShowSuccess(false), 1500);

            if (questionNumber >= MAX_QUESTIONS) {
                playLevelComplete();
                setTimeout(() => setCompleted(true), 1000);
            } else {
                setQuestionNumber(q => q + 1);
                setTimeout(generateRound, 1000);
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
                levelId={3}
                title="Shape Safari"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={3}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!currentAnimal) return null;

    return (
        <LevelContainer
            levelId={3}
            title="Shape Safari"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-[#E8F5E9] p-4 flex flex-col justify-between">
                {/* Zones */}
                <div className="flex justify-around items-start pt-10">
                    {SHAPES.map((shape) => (
                        <div
                            key={shape.id}
                            className={`w-28 h-28 md:w-36 md:h-36 ${shape.color} border-4 border-dashed rounded-3xl flex flex-col items-center justify-center relative`}
                        >
                            <shape.icon className="w-8 h-8 md:w-12 md:h-12 opacity-50 mb-2" />
                            <span className="font-bold text-gray-700 text-sm md:text-base">{shape.label}</span>
                        </div>
                    ))}
                </div>

                {/* Draggable Animal */}
                <div className="flex-1 flex items-center justify-center">
                    <AnimatePresence mode='wait'>
                        {currentAnimal && (
                            <motion.div
                                key={key}
                                drag
                                dragSnapToOrigin
                                dragConstraints={{ top: -300, bottom: 0, left: -200, right: 200 }}
                                onDragEnd={(e, info) => {
                                    const x = info.point.x;
                                    const y = info.point.y;
                                    const winHeight = window.innerHeight;
                                    const winWidth = window.innerWidth;

                                    if (y < winHeight / 2) {
                                        if (x < winWidth / 3) handleDrop(SHAPES[0].id);
                                        else if (x < (winWidth / 3) * 2) handleDrop(SHAPES[1].id);
                                        else handleDrop(SHAPES[2].id);
                                    }
                                }}
                                whileHover={{ scale: 1.1 }}
                                whileDrag={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                                className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center cursor-grab active:cursor-grabbing border-4 border-orange-400 touch-none"
                            >
                                <currentAnimal.icon className="w-16 h-16 md:w-20 md:h-20 text-orange-600 mb-2" />
                                <span className="font-bold text-gray-600 uppercase tracking-widest text-xs md:text-sm">
                                    {(currentAnimal.shape).toUpperCase()} TEAM
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="text-center text-gray-500 pb-8 text-lg font-bold" style={{ textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}>
                    Drag the animal to its matching shape zone!
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level3;
