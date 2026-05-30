import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Star, Award, Calendar, User, ArrowLeft, TrendingUp } from 'lucide-react';

const ProfilePage = () => {
    const navigate = useNavigate();
    const { user, points, stars } = useUserStore();

    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 px-4 py-8">
            <div className="container mx-auto max-w-4xl">
                {/* Back Button */}
                <motion.button
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    onClick={() => navigate('/dashboard')}
                    className="mb-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span className="text-lg">Back to Dashboard</span>
                </motion.button>

                {/* Profile Header */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20"
                >
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        {/* Avatar */}
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="w-32 h-32 bg-gradient-to-br from-math-orange to-math-pink rounded-full flex items-center justify-center text-7xl shadow-2xl border-4 border-white/30"
                        >
                            {user.avatar?.emoji || '👤'}
                        </motion.div>

                        {/* User Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
                                {user.name || 'Explorer'}
                            </h1>
                            <div className="flex flex-col gap-2 text-white/80">
                                <div className="flex items-center gap-2 justify-center md:justify-start">
                                    <Calendar className="w-5 h-5" />
                                    <span className="text-lg">Age: {user.age || '—'} years</span>
                                </div>
                                <div className="flex items-center gap-2 justify-center md:justify-start">
                                    <User className="w-5 h-5" />
                                    <span className="text-lg">Born: {formatDate(user.dob)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Total Stars */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/90 text-lg mb-2">Total Stars</p>
                                <motion.p
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.4, type: 'spring' }}
                                    className="text-6xl font-black text-white"
                                >
                                    {stars || 0}
                                </motion.p>
                            </div>
                            <Star className="w-20 h-20 text-white fill-white opacity-20" />
                        </div>
                    </motion.div>

                    {/* Total Points */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/90 text-lg mb-2">Total Points</p>
                                <motion.p
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.5, type: 'spring' }}
                                    className="text-6xl font-black text-white"
                                >
                                    {points || 0}
                                </motion.p>
                            </div>
                            <Award className="w-20 h-20 text-white opacity-20" />
                        </div>
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                    <button
                        onClick={() => navigate('/progress')}
                        className="bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl p-6 transition-all border-2 border-white/20 hover:border-white/40 flex items-center gap-4 group"
                    >
                        <TrendingUp className="w-10 h-10 text-math-orange group-hover:scale-110 transition-transform" />
                        <div className="text-left">
                            <h3 className="text-xl font-bold text-white">View Progress</h3>
                            <p className="text-white/70">Track your learning journey</p>
                        </div>
                    </button>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl p-6 transition-all border-2 border-white/20 hover:border-white/40 flex items-center gap-4 group"
                    >
                        <Star className="w-10 h-10 text-yellow-400 fill-yellow-400 group-hover:scale-110 transition-transform" />
                        <div className="text-left">
                            <h3 className="text-xl font-bold text-white">Play Levels</h3>
                            <p className="text-white/70">Continue your adventure</p>
                        </div>
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default ProfilePage;
