import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelContainer from '../../components/LevelContainer';
import LevelCompletion from '../../components/LevelCompletion';
import { Skull, Shield, Sword } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '../../store/userStore';
import SuccessPopup from '../../components/SuccessPopup';
import { playSuccess, playError } from '../../utils/sounds';

const MAX_QUESTIONS = 15;

const Level12 = () => {
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [bossHealth, setBossHealth] = useState(100);
    const [question, setQuestion] = useState({ text: "1 + 1", ans: 2 });
    const [options, setOptions] = useState([]);
    const [attackAnim, setAttackAnim] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const addPoints = useUserStore(state => state.addPoints);

    useEffect(() => {
        generateRound();
        if (score === 0) setBossHealth(100);
    }, [score]);

    const generateRound = () => {
        if (questionNumber > MAX_QUESTIONS) {
            setCompleted(true);
            return;
        }

        if (bossHealth <= 0) return;

        const ops = ['+', '-', '*'];
        const op = ops[Math.floor(Math.random() * ops.length)];
        let a, b, ans;

        if (op === '+') { a = Math.floor(Math.random() * 10); b = Math.floor(Math.random() * 10); ans = a + b; }
        else if (op === '-') { a = Math.floor(Math.random() * 10) + 5; b = Math.floor(Math.random() * 5); ans = a - b; }
        else { a = Math.floor(Math.random() * 5); b = Math.floor(Math.random() * 5); ans = a * b; }

        setQuestion({ text: `${a} ${op} ${b}`, ans });

        const opts = [ans];
        while (opts.length < 3) {
            const r = Math.floor(Math.random() * 20);
            if (!opts.includes(r)) opts.push(r);
        }
        setOptions(opts.sort(() => Math.random() - 0.5));
    };

    const handleAttack = (val) => {
        if (val === question.ans) {
            setShowSuccess(true);
            setAttackAnim(true);
            playSuccess();
            setTimeout(() => setAttackAnim(false), 500);

            if (addPoints) addPoints(10);

            
            setTimeout(() => setShowSuccess(false), 1500);

            setBossHealth(h => {
                const newHealth = h - 20;
                if (newHealth <= 0) {
                    try {
                        confetti({ particleCount: 300, spread: 360, colors: ['#FF0000', '#FFD700'] });
                    } catch (e) { console.error(e); }
                }
                return newHealth;
            });

            setScore(s => s + 1);

            if (questionNumber >= MAX_QUESTIONS) {
                setTimeout(() => setCompleted(true), 1000);
            } else {
                setQuestionNumber(q => q + 1);
                setTimeout(generateRound, 1000);
            }
        } else {
            playError();
            if (navigator.vibrate) navigator.vibrate(200);
        }
    };

    const handleRestart = () => {
        setScore(0);
        setQuestionNumber(1);
        setBossHealth(100);
        setCompleted(false);
        generateRound();
    };

    if (completed) {
        return (
            <LevelContainer
                levelId={12}
                title="Math Hero Galaxy"
                score={score}
                total={MAX_QUESTIONS}
                questionNumber={questionNumber}
                onRestart={handleRestart}
            >
                <LevelCompletion
                    score={score}
                    total={MAX_QUESTIONS}
                    levelId={12}
                    onRestart={handleRestart}
                />
            </LevelContainer>
        );
    }

    if (!options || options.length === 0) return null;

    return (
        <LevelContainer
            levelId={12}
            title="Math Hero Galaxy"
            score={score}
            total={MAX_QUESTIONS}
            questionNumber={questionNumber}
            onRestart={handleRestart}
        >
            <div className="relative w-full h-full bg-black overflow-hidden flex flex-col items-center pt-8 px-4">

                <div className="relative mt-8 mb-8 md:mb-12">
                    <div className="w-56 md:w-64 h-4 md:h-6 bg-gray-700 rounded-full mb-4 border-2 border-white/20">
                        <motion.div
                            className="h-full bg-red-600 rounded-full"
                            animate={{ width: `${Math.max(0, bossHealth)}%` }}
                        />
                    </div>

                    <motion.div
                        animate={attackAnim ? { x: [0, 10, -10, 0], color: '#ff0000' } : { y: [0, -20, 0] }}
                        transition={attackAnim ? { duration: 0.2 } : { duration: 3, repeat: Infinity }}
                        className="text-[8rem] md:text-[10rem]"
                    >
                        👾
                    </motion.div>
                </div>

                {attackAnim && (
                    <motion.div
                        initial={{ scale: 0, bottom: 200 }}
                        animate={{ scale: 3, opacity: 0 }}
                        className="absolute text-yellow-400 font-bold z-50 text-4xl md:text-6xl"
                        style={{ top: '30%' }}
                    >
                        💥 BAM!
                    </motion.div>
                )}

                <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl border-2 border-purple-500 mb-8">
                    <h2 className="text-4xl md:text-6xl font-black text-white">{question.text} = ?</h2>
                </div>

                <div className="flex gap-4 md:gap-6 z-20">
                    {options.map((opt, i) => (
                        <motion.button
                            key={i}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleAttack(opt)}
                            className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl md:text-4xl font-bold border-4 border-white/20 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                        >
                            {opt}
                        </motion.button>
                    ))}
                </div>

                {/* Success Popup */}
                <SuccessPopup show={showSuccess} />
            </div>
        </LevelContainer>
    );
};

export default Level12;
