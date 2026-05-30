import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Star, Play, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const categories = [
    {
        id: 'easy',
        title: '🌟 Counting Kingdom (Ages 4-6)',
        icon: Sparkles,
        levels: [
            { id: 1, title: 'Touch & Count', desc: 'Count 1-5 objects', age: '4-5', color: 'from-blue-400 to-indigo-500', unlocked: true },
            { id: 2, title: 'Shape Hunt', desc: 'Find shapes 1-10', age: '5-6', color: 'from-purple-500 to-violet-500', unlocked: true },
            { id: 3, title: 'Fruit Farm', desc: 'Simple Addition', age: '6', color: 'from-green-500 to-emerald-500', unlocked: true },
            { id: 4, title: 'Balloon Pop', desc: 'Subtraction Fun', age: '6', color: 'from-cyan-500 to-blue-500', unlocked: true },
        ]
    },
    {
        id: 'medium',
        title: '🌲 Pattern Forest (Ages 7-9)',
        icon: Star,
        levels: [
            { id: 5, title: 'Number Racing', desc: 'Add/Sub to 20', age: '7', color: 'from-orange-400 to-amber-500', unlocked: true },
            { id: 6, title: 'Fairy Multiply', desc: 'Groups & Stars', age: '7-8', color: 'from-pink-500 to-rose-500', unlocked: true },
            { id: 7, title: 'Pizza Division', desc: 'Fair Sharing', age: '8', color: 'from-red-500 to-orange-500', unlocked: true },
            { id: 8, title: 'Cake Fractions', desc: 'Cut & Share', age: '8-9', color: 'from-yellow-400 to-orange-500', unlocked: true },
        ]
    },
    {
        id: 'hard',
        title: '🚀 Number Galaxy (Ages 9-12)',
        icon: Play,
        levels: [
            { id: 9, title: 'Planet Systems', desc: 'Place Value', age: '9-10', color: 'from-indigo-400 to-purple-600', unlocked: true },
            { id: 10, title: 'Zero Gravity', desc: 'Decimals', age: '10', color: 'from-sky-400 to-cyan-500', unlocked: true },
            { id: 11, title: 'Space Forts', desc: 'Geometry', age: '11', color: 'from-fuchsia-500 to-purple-600', unlocked: true },
            { id: 12, title: 'Portal Algebra', desc: 'Equations', age: '11-12', color: 'from-gray-500 to-slate-600', unlocked: true },
        ]
    }
];


const getLevelImage = (id) => `/assets/level-covers/level${id}.png`;

const GameCard = ({ level, isWide = false }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => level.unlocked && navigate(`/level/${level.id}`)}
            className={`
                group relative overflow-hidden rounded-2xl cursor-pointer
                ${isWide ? 'col-span-2 aspect-[2/1]' : 'w-full aspect-[4/3]'}
                bg-gray-800 border-[3px] border-white/10 hover:border-math-pink/70 transition-all
                ${!level.unlocked ? 'opacity-50 cursor-not-allowed' : ''}
            `}
        >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${level.color} opacity-100`} />

            {/* User Image Overlay */}
            <img
                src={getLevelImage(level.id)}
                alt={level.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => e.target.style.display = 'none'}
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            {/* Age Badge */}
            {level.age && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-gray-800 shadow-lg z-10">
                    Age {level.age}
                </div>
            )}

            {/* Level Number Badge */}
            <div className="absolute top-3 left-3 w-10 h-10 bg-math-pink rounded-full flex items-center justify-center text-white font-black text-lg shadow-lg z-10">
                {level.id}
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-4 z-10">
                {level.unlocked && (
                    <div className="mb-2 px-3 py-1 bg-green-400 text-black text-xs font-bold rounded-full uppercase tracking-wider inline-block">
                        ▶ Play Now
                    </div>
                )}
                <h3 className="text-xl md:text-2xl font-black text-white leading-tight drop-shadow-lg mb-1">
                    {level.title}
                </h3>
                <p className="text-sm text-white/90 font-medium">{level.desc}</p>
            </div>

            {/* Lock Overlay */}
            {!level.unlocked && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
                    <Lock className="w-12 h-12 text-white/70" />
                </div>
            )}

            {/* Hover Play Icon */}
            {level.unlocked && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <Play className="w-8 h-8 fill-white text-white ml-1" />
                </div>
            )}
        </motion.div>
    );
};

const LevelMap = () => {
    return (
        <div className="space-y-10 pb-20">
            {categories.map((cat, idx) => (
                <div key={cat.id} className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-center gap-2 mb-4 px-2">
                        <cat.icon className="w-6 h-6 text-math-orange" />
                        <h2 className="text-2xl font-bold text-white capitalize">{cat.title}</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 place-content-center">
                        {cat.levels.map((level, i) => (
                            <GameCard
                                key={level.id}
                                level={level}
                                isWide={cat.id === 'new' && i === 0}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LevelMap;
