import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Star, Trophy, Target, TrendingUp, Award, Lock, CheckCircle, ArrowLeft, Sparkles } from 'lucide-react';

const ProgressPage = () => {
    const navigate = useNavigate();
    const { levelProgress, stars, points } = useUserStore();

    const totalLevels = 12;
    const completedLevels = Object.keys(levelProgress || {}).filter(
        id => levelProgress[id]?.completed
    ).length;

    
    const averageScore = completedLevels > 0
        ? Math.round(
            Object.values(levelProgress || {}).reduce((sum, level) => sum + (level.percentage || 0), 0) / completedLevels
        )
        : 0;

    
    const bestScore = Math.max(
        0,
        ...Object.values(levelProgress || {}).map(level => level.percentage || 0)
    );

    
    const achievements = [
        {
            id: 'first',
            title: 'First Steps',
            description: 'Complete your first level',
            icon: '🎯',
            unlocked: completedLevels >= 1
        },
        {
            id: 'star',
            title: 'Rising Star',
            description: 'Earn 5 stars',
            icon: '⭐',
            unlocked: stars >= 5
        },
        {
            id: 'perfect',
            title: 'Math Genius',
            description: 'Get 100% on any level',
            icon: '🧠',
            unlocked: bestScore === 100
        },
        {
            id: 'persistent',
            title: 'Persistent Learner',
            description: 'Complete 6 levels',
            icon: '💪',
            unlocked: completedLevels >= 6
        },
        {
            id: 'master',
            title: 'Math Master',
            description: 'Complete all 12 levels',
            icon: '👑',
            unlocked: completedLevels === totalLevels
        }
    ];

    
    const getNextLevel = () => {
        for (let i = 1; i <= totalLevels; i++) {
            if (!levelProgress[i]?.completed) {
                return i;
            }
        }
        return null;
    };

    const nextLevel = getNextLevel();

    
    const categories = [
        { name: 'Counting Kingdom', range: [1, 4], color: 'from-blue-500 to-purple-500' },
        { name: 'Pattern Forest', range: [5, 8], color: 'from-orange-500 to-pink-500' },
        { name: 'Number Galaxy', range: [9, 12], color: 'from-indigo-500 to-purple-600' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 px-4 py-8">
            <div className="container mx-auto max-w-6xl">
                {/* Back Button */}
                <motion.button
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    onClick={() => navigate('/profile')}
                    className="mb-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span className="text-lg">Back to Profile</span>
                </motion.button>

                {/* Page Title */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-2">
                        Your Learning Journey
                    </h1>
                    <p className="text-xl text-white/70">Track your progress and achievements</p>
                </motion.div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 mb-1">Levels Completed</p>
                                <p className="text-4xl font-black text-white">{completedLevels}/{totalLevels}</p>
                            </div>
                            <CheckCircle className="w-12 h-12 text-green-400" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 mb-1">Average Score</p>
                                <p className="text-4xl font-black text-white">{averageScore}%</p>
                            </div>
                            <TrendingUp className="w-12 h-12 text-blue-400" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 mb-1">Best Performance</p>
                                <p className="text-4xl font-black text-white">{bestScore}%</p>
                            </div>
                            <Trophy className="w-12 h-12 text-yellow-400" />
                        </div>
                    </motion.div>
                </div>

                {/* Level Progress Grid */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 border-2 border-white/20 mb-8"
                >
                    <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-2">
                        <Target className="w-8 h-8" />
                        Level Progress
                    </h2>

                    {categories.map((category, catIdx) => (
                        <div key={category.name} className="mb-6 last:mb-0">
                            <h3 className="text-xl font-bold text-white/80 mb-3">{category.name}</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {Array.from({ length: category.range[1] - category.range[0] + 1 }, (_, i) => {
                                    const levelId = category.range[0] + i;
                                    const levelData = levelProgress[levelId];
                                    const isCompleted = levelData?.completed;
                                    const levelStars = levelData?.stars || 0;

                                    return (
                                        <motion.div
                                            key={levelId}
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.5 + catIdx * 0.1 + i * 0.05 }}
                                            className={`
                                                relative rounded-xl p-4 border-2 transition-all
                                                ${isCompleted
                                                    ? 'bg-gradient-to-br ' + category.color + ' border-white/30'
                                                    : 'bg-white/5 border-white/10 opacity-60'
                                                }
                                            `}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-white font-bold">Level {levelId}</span>
                                                {isCompleted ? (
                                                    <CheckCircle className="w-5 h-5 text-white" />
                                                ) : (
                                                    <Lock className="w-5 h-5 text-white/50" />
                                                )}
                                            </div>
                                            {isCompleted && (
                                                <>
                                                    <div className="flex gap-1 mb-2">
                                                        {[1, 2, 3].map(star => (
                                                            <Star
                                                                key={star}
                                                                className={`w-4 h-4 ${star <= levelStars
                                                                    ? 'text-yellow-300 fill-yellow-300'
                                                                    : 'text-white/30'
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                    <p className="text-sm text-white/90 font-bold">
                                                        {levelData.percentage}%
                                                    </p>
                                                </>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Achievements */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 border-2 border-white/20 mb-8"
                >
                    <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-2">
                        <Award className="w-8 h-8" />
                        Achievements
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {achievements.map((achievement, idx) => (
                            <motion.div
                                key={achievement.id}
                                initial={{ scale: 0, rotate: -10 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ delay: 0.7 + idx * 0.1 }}
                                className={`
                                    rounded-xl p-4 border-2 transition-all
                                    ${achievement.unlocked
                                        ? 'bg-gradient-to-br from-yellow-500 to-orange-500 border-yellow-300'
                                        : 'bg-white/5 border-white/10 opacity-50'
                                    }
                                `}
                            >
                                <div className="text-5xl mb-2">{achievement.icon}</div>
                                <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
                                <p className="text-sm text-white/80">{achievement.description}</p>
                                {achievement.unlocked && (
                                    <div className="mt-2 flex items-center gap-1 text-white/90">
                                        <Sparkles className="w-4 h-4" />
                                        <span className="text-xs font-bold">UNLOCKED!</span>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Next Recommendation */}
                {nextLevel && (
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="bg-gradient-to-r from-math-orange to-math-pink rounded-3xl p-8 border-2 border-white/30"
                    >
                        <h2 className="text-2xl font-black text-white mb-4">
                            🎯 Ready for the Next Challenge?
                        </h2>
                        <p className="text-white/90 mb-6">
                            Level {nextLevel} is waiting for you! Keep up the amazing work!
                        </p>
                        <button
                            onClick={() => navigate(`/level/${nextLevel}`)}
                            className="bg-white text-math-orange font-black px-8 py-4 rounded-xl text-lg hover:scale-105 transition-transform"
                        >
                            Start Level {nextLevel}
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ProgressPage;
