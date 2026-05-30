import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUserStore } from '../../../store/userStore';

const WelcomeStep = () => {
    const { login, register, isLoading, error } = useUserStore();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(email, password);
                // The store will update onboardingStatus to 'NAME' or whatever the backend returns
            }
        } catch (err) {
            console.error('Auth error', err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -100 }}
            className="text-center flex flex-col items-center w-full max-w-md"
        >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-math-pink via-white to-math-orange drop-shadow-2xl animate-float">
                Mathgaze
            </h1>

            <p className="text-lg md:text-xl text-glass-white mb-8">
                {isLogin ? "Welcome back, explorer!" : "Start your magical journey!"}
            </p>

            <form onSubmit={handleSubmit} className="w-full bg-slate-800/50 p-8 rounded-3xl backdrop-blur-md border border-white/10 shadow-xl">
                <div className="flex justify-center mb-6 space-x-4">
                    <button
                        type="button"
                        onClick={() => setIsLogin(true)}
                        className={`text-lg font-bold pb-2 border-b-2 transition-colors ${isLogin ? 'border-math-orange text-math-orange' : 'border-transparent text-white/50'}`}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsLogin(false)}
                        className={`text-lg font-bold pb-2 border-b-2 transition-colors ${!isLogin ? 'border-math-orange text-math-orange' : 'border-transparent text-white/50'}`}
                    >
                        Register
                    </button>
                </div>

                {error && <p className="text-red-400 mb-4 text-sm">{error}</p>}

                <div className="space-y-4 mb-8">
                    <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-math-orange transition-colors"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-math-orange transition-colors"
                    />
                </div>

                <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: isLoading ? 1 : 1.05 }}
                    whileTap={{ scale: isLoading ? 1 : 0.95 }}
                    className={`w-full py-4 rounded-xl text-xl font-bold shadow-[0_0_20px_rgba(249,115,22,0.3)] border-2 border-orange-400 transition-colors ${isLoading ? 'bg-math-orange/50 text-white/50 cursor-not-allowed' : 'bg-math-orange text-white'}`}
                >
                    {isLoading ? 'Loading...' : (isLogin ? 'Let\'s Go!' : 'Sign Up')}
                </motion.button>
            </form>
        </motion.div>
    );
};

export default WelcomeStep;
