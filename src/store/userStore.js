import { create } from 'zustand';
import { api } from '../utils/api';

export const useUserStore = create((set, get) => ({
    user: {
        name: '',
        gender: '',
        dob: '',
        age: 0,
        avatar: null,
    },
    points: 0,
    stars: 0,
    levelProgress: {},
    onboardingStatus: 'WELCOME',

    // Auth state
    isAuthenticated: false,
    isLoading: false,
    error: null,

    timerStartTime: null,
    timerDuration: 45 * 60 * 1000,
    timerExpired: false,
    lastPlayDate: null,

    // --- Auth Actions ---
    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const data = await api.login({ email, password });
            localStorage.setItem('token', data.token);
            set({
                isAuthenticated: true,
                onboardingStatus: data.onboardingStatus === 'WELCOME' ? 'NAME' : data.onboardingStatus,
                user: { ...get().user, name: data.name },
                points: data.points,
                stars: data.stars,
                isLoading: false
            });
            await get().fetchUserData(); // Fetch full profile and progress
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    register: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const data = await api.register({ email, password });
            localStorage.setItem('token', data.token);
            set({
                isAuthenticated: true,
                onboardingStatus: data.onboardingStatus === 'WELCOME' ? 'NAME' : data.onboardingStatus,
                isLoading: false
            });
            await get().fetchUserData();
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({
            isAuthenticated: false,
            user: { name: '', gender: '', dob: '', age: 0, avatar: null },
            points: 0,
            stars: 0,
            levelProgress: {},
            onboardingStatus: 'WELCOME',
            timerStartTime: null,
            timerExpired: false,
            lastPlayDate: null
        });
    },

    fetchUserData: async () => {
        if (!localStorage.getItem('token')) return;

        set({ isLoading: true });
        try {
            const [profile, progressMap] = await Promise.all([
                api.getMe(),
                api.getAllProgress()
            ]);

            set({
                isAuthenticated: true,
                user: {
                    name: profile.name || '',
                    gender: profile.gender || '',
                    dob: profile.dob || '',
                    age: profile.age || 0,
                    avatar: profile.avatar || null,
                },
                points: profile.points || 0,
                stars: profile.stars || 0,
                onboardingStatus: profile.onboardingStatus === 'WELCOME' ? 'NAME' : (profile.onboardingStatus || 'WELCOME'),
                timerStartTime: profile.timerStartTime ? new Date(profile.timerStartTime).getTime() : null,
                timerExpired: profile.timerExpired || false,
                lastPlayDate: profile.lastPlayDate || null,
                levelProgress: progressMap || {},
                isLoading: false
            });
        } catch (error) {
            set({ error: error.message, isLoading: false, isAuthenticated: false });
            localStorage.removeItem('token');
        }
    },

    // --- Profile Actions ---
    setName: async (name) => {
        set((state) => ({ user: { ...state.user, name } })); // Optimistic
        if (get().isAuthenticated) await api.updateProfile({ name }).catch(console.error);
    },

    setGender: async (gender) => {
        set((state) => ({ user: { ...state.user, gender } }));
        if (get().isAuthenticated) await api.updateProfile({ gender }).catch(console.error);
    },

    setDob: async (dob) => {
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        set((state) => ({ user: { ...state.user, dob, age } }));
        if (get().isAuthenticated) await api.updateProfile({ dob }).catch(console.error);
    },

    setAvatar: async (avatar) => {
        set((state) => ({ user: { ...state.user, avatar } }));
        if (get().isAuthenticated) await api.updateProfile({ avatar }).catch(console.error);
    },

    setOnboardingStatus: async (status) => {
        set({ onboardingStatus: status });
        if (get().isAuthenticated) await api.updateProfile({ onboardingStatus: status }).catch(console.error);
    },

    completeOnboarding: async () => {
        set({ onboardingStatus: 'HOME' });
        if (get().isAuthenticated) await api.updateProfile({ onboardingStatus: 'HOME' }).catch(console.error);
    },

    // --- Progress Actions ---
    updateLevelProgress: async (levelId, score, total, stars) => {
        const percentage = Math.round((score / total) * 100);

        // Optimistic UI update
        const prevPoints = get().points;
        const prevStars = get().stars;
        const prevProgress = get().levelProgress[levelId] || { stars: 0 };

        let starsGained = Math.max(0, stars - prevProgress.stars);
        let pointsGained = score; // Assuming we just add the new score? Or we only add diff. Mathgaze adds unconditionally.

        set((state) => ({
            points: state.points + pointsGained,
            stars: state.stars + starsGained,
            levelProgress: {
                ...state.levelProgress,
                [levelId]: {
                    completed: true,
                    score,
                    total,
                    stars,
                    percentage,
                    completedAt: new Date().toISOString()
                }
            }
        }));

        if (get().isAuthenticated) {
            try {
                const result = await api.saveLevelProgress(levelId, { score, total, stars });
                // Sync exact totals from backend to prevent desync
                set({
                    points: result.userTotals.points,
                    stars: result.userTotals.stars
                });
            } catch (error) {
                console.error('Failed to save progress:', error);
                // In a robust app, we might revert optimistic update here.
            }
        }
    },

    // Adding points/stars directly (Legacy - should use updateLevelProgress ideally)
    addPoints: (amount) => set((state) => ({ points: (state.points || 0) + amount })),
    addStars: (amount) => set((state) => ({ stars: (state.stars || 0) + amount })),

    // Getters
    getTotalStars: () => get().stars || 0,
    getTotalPoints: () => get().points || 0,
    getCompletedLevels: () => {
        const state = get();
        return Object.keys(state.levelProgress || {}).filter(
            id => state.levelProgress[id].completed
        ).length;
    },

    // --- Timer Actions ---
    startTimer: async () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];

        let updates = {};
        if (state.lastPlayDate !== today) {
            updates = {
                timerStartTime: Date.now(),
                timerExpired: false,
                lastPlayDate: today
            };
        } else if (!state.timerStartTime && !state.timerExpired) {
            updates = {
                timerStartTime: Date.now(),
                lastPlayDate: today
            };
        }

        if (Object.keys(updates).length > 0) {
            set(updates);
            if (get().isAuthenticated) {
                await api.updateTimer(updates).catch(console.error);
            }
        }
    },

    checkTimerExpiry: async () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];

        if (state.lastPlayDate !== today) {
            const updates = {
                timerStartTime: null,
                timerExpired: false,
                lastPlayDate: null
            };
            set(updates);
            if (get().isAuthenticated) await api.updateTimer(updates).catch(console.error);
            return false;
        }

        if (!state.timerStartTime || state.timerExpired) {
            return state.timerExpired;
        }

        const elapsed = Date.now() - state.timerStartTime;
        if (elapsed >= state.timerDuration) {
            set({ timerExpired: true });
            if (get().isAuthenticated) await api.updateTimer({ timerExpired: true }).catch(console.error);
            return true;
        }
        return false;
    },

    getRemainingTime: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];

        if (state.lastPlayDate !== today || !state.timerStartTime) {
            return state.timerDuration;
        }

        if (state.timerExpired) {
            return 0;
        }

        const elapsed = Date.now() - state.timerStartTime;
        const remaining = Math.max(0, state.timerDuration - elapsed);
        return remaining;
    },

    resetDailyTimer: async () => {
        const updates = {
            timerStartTime: null,
            timerExpired: false,
            lastPlayDate: null
        };
        set(updates);
        if (get().isAuthenticated) await api.updateTimer(updates).catch(console.error);
    },
}));
