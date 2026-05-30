const mongoose = require('mongoose');

const levelProgressSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    levelId: { type: String, required: true },
    completed: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    stars: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    completedAt: { type: Date, default: Date.now }
}, {
    timestamps: true
});

// Ensure a user has only one progress record per level
levelProgressSchema.index({ userId: 1, levelId: 1 }, { unique: true });

module.exports = mongoose.model('LevelProgress', levelProgressSchema);
