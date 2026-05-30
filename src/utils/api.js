const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const fetchWithAuth = async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');

    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        ...options,
        headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
};

export const api = {
    // Auth
    register: (userData) => fetchWithAuth('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    login: (userData) => fetchWithAuth('/auth/login', { method: 'POST', body: JSON.stringify(userData) }),
    getMe: () => fetchWithAuth('/auth/me', { method: 'GET' }),

    // User Profile
    updateProfile: (profileData) => fetchWithAuth('/users/profile', { method: 'PUT', body: JSON.stringify(profileData) }),
    updateTimer: (timerData) => fetchWithAuth('/users/timer', { method: 'PATCH', body: JSON.stringify(timerData) }),

    // Progress
    saveLevelProgress: (levelId, data) => fetchWithAuth(`/progress/level/${levelId}`, { method: 'POST', body: JSON.stringify(data) }),
    getAllProgress: () => fetchWithAuth('/progress', { method: 'GET' }),
};
