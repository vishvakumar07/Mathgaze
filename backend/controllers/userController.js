const User = require('../models/User');

// @desc    Update user profile details
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
    try {
        const { name, gender, dob, avatar, onboardingStatus } = req.body;

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Calculate age if dob is provided
        let age = user.age;
        if (dob) {
            const birthDate = new Date(dob);
            const today = new Date();
            age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
        }

        user.name = name || user.name;
        user.gender = gender || user.gender;
        user.dob = dob || user.dob;
        user.age = age;
        user.avatar = avatar !== undefined ? avatar : user.avatar;
        user.onboardingStatus = onboardingStatus || user.onboardingStatus;

        const updatedUser = await user.save();
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update timer status
// @route   PATCH /api/users/timer
// @access  Private
const updateTimer = async (req, res) => {
    try {
        const { timerStartTime, timerExpired, lastPlayDate } = req.body;

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (timerStartTime !== undefined) user.timerStartTime = timerStartTime;
        if (timerExpired !== undefined) user.timerExpired = timerExpired;
        if (lastPlayDate !== undefined) user.lastPlayDate = lastPlayDate;

        const updatedUser = await user.save();
        res.status(200).json({
            timerStartTime: updatedUser.timerStartTime,
            timerExpired: updatedUser.timerExpired,
            lastPlayDate: updatedUser.lastPlayDate
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    updateProfile,
    updateTimer
};
