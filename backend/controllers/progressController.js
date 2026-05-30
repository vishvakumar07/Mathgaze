const LevelProgress = require('../models/LevelProgress');
const User = require('../models/User');

// @desc    Save or update level progress
// @route   POST /api/progress/level/:levelId
// @access  Private
const saveLevelProgress = async (req, res) => {
    try {
        const { levelId } = req.params;
        const { score, total, stars } = req.body;
        const userId = req.user.id;

        const percentage = Math.round((score / total) * 100);

        // Find existing progress
        let progress = await LevelProgress.findOne({ userId, levelId });

        let starsGained = 0;
        let pointsGained = score;

        if (progress) {
            // Replaying level - only increase stars if new score is better
            starsGained = Math.max(0, stars - progress.stars);
            // Points gained would just be the new score if we simply add it each time,
            // or we might only add the diff. Mathgaze adds score to points.

            progress.score = score;
            progress.total = total;
            progress.stars = stars;
            progress.percentage = percentage;
            progress.completed = true;
            progress.completedAt = new Date();

            await progress.save();
        } else {
            // First time completing level
            starsGained = stars;

            progress = await LevelProgress.create({
                userId,
                levelId,
                completed: true,
                score,
                total,
                stars,
                percentage
            });
        }

        // Update user totals
        const user = await User.findById(userId);
        if (user) {
            user.points += pointsGained;
            user.stars += starsGained;
            await user.save();
        }

        res.status(200).json({
            progress,
            userTotals: { points: user.points, stars: user.stars }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all user level progress
// @route   GET /api/progress
// @access  Private
const getAllProgress = async (req, res) => {
    try {
        const progresses = await LevelProgress.find({ userId: req.user.id });

        // Format to map for frontend
        const progressMap = {};
        progresses.forEach(p => {
            progressMap[p.levelId] = {
                completed: p.completed,
                score: p.score,
                total: p.total,
                stars: p.stars,
                percentage: p.percentage,
                completedAt: p.completedAt
            };
        });

        res.status(200).json(progressMap);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    saveLevelProgress,
    getAllProgress
};
