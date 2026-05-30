import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../../../store/userStore';
import { Sparkles, Play } from 'lucide-react';

const AVATARS = [
    { id: 1, emoji: '🦁', name: 'Lion', color: '#F59E0B' },
    { id: 2, emoji: '🐼', name: 'Panda', color: '#10B981' },
    { id: 3, emoji: '🦊', name: 'Fox', color: '#EF4444' },
    { id: 4, emoji: '🐨', name: 'Koala', color: '#8B5CF6' },
    { id: 5, emoji: '🐯', name: 'Tiger', color: '#F97316' },
    { id: 6, emoji: '🐸', name: 'Frog', color: '#22C55E' },
    { id: 7, emoji: '🐱', name: 'Cat', color: '#EC4899' },
    { id: 8, emoji: '🐶', name: 'Dog', color: '#3B82F6' },
    { id: 9, emoji: '🦄', name: 'Unicorn', color: '#A855F7' },
    { id: 10, emoji: '🐻', name: 'Bear', color: '#92400E' },
    { id: 11, emoji: '🦉', name: 'Owl', color: '#0EA5E9' },
    { id: 12, emoji: '🐰', name: 'Bunny', color: '#F472B6' },
];

const AvatarStep = () => {
    const [selectedAvatar, setSelectedAvatar] = useState(null);
    const { setAvatar, completeOnboarding, user } = useUserStore();

    const handleContinue = () => {
        if (selectedAvatar) {
            setAvatar(selectedAvatar);
            completeOnboarding();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center w-full max-w-5xl"
        >
            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-5xl font-black mb-4 text-white text-center"
            >
                Choose Your Avatar
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-white/70 mb-8 text-center"
            >
                Pick a fun character to represent you, {user.name}!
            </motion.p>

            {/* Avatar Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 mb-10 w-full px-4"
            >
                {AVATARS.map((avatar, index) => (
                    <motion.button
                        key={avatar.id}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5 + index * 0.05, type: 'spring', bounce: 0.5 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedAvatar(avatar)}
                        className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-300 ${selectedAvatar?.id === avatar.id
                                ? 'bg-gradient-to-br from-math-orange to-math-pink shadow-[0_0_30px_rgba(236,72,153,0.6)] scale-105'
                                : 'bg-white/10 hover:bg-white/20 backdrop-blur-md'
                            } border-2 ${selectedAvatar?.id === avatar.id
                                ? 'border-white'
                                : 'border-white/20'
                            }`}
                        style={{
                            boxShadow: selectedAvatar?.id === avatar.id
                                ? `0 0 40px ${avatar.color}80`
                                : 'none'
                        }}
                    >
                        {/* Selected Badge */}
                        {selectedAvatar?.id === avatar.id && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                            >
                                <span className="text-white text-lg">✓</span>
                            </motion.div>
                        )}

                        <div className="text-4xl md:text-5xl lg:text-6xl">
                            {avatar.emoji}
                        </div>
                        <span className="text-xs md:text-sm font-bold text-white/80">
                            {avatar.name}
                        </span>
                    </motion.button>
                ))}
            </motion.div>

            {/* Continue Button */}
            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleContinue}
                disabled={!selectedAvatar}
                className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-math-orange to-math-pink text-white text-xl md:text-2xl font-bold rounded-full shadow-[0_0_30px_rgba(236,72,153,0.5)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all"
            >
                <Sparkles className="w-6 h-6 animate-pulse" />
                Start Playing
                <Play className="fill-current w-6 h-6" />
            </motion.button>

            {/* Selected Avatar Preview */}
            {selectedAvatar && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-8 text-center"
                >
                    <p className="text-white/60 text-sm">You selected:</p>
                    <p className="text-2xl font-bold text-white flex items-center gap-2 justify-center mt-2">
                        <span className="text-4xl">{selectedAvatar.emoji}</span>
                        {selectedAvatar.name}
                    </p>
                </motion.div>
            )}
        </motion.div>
    );
};

export default AvatarStep;
