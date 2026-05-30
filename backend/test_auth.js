

const API_URL = 'http://localhost:5000/api/auth';
const TEST_USER = {
    email: `test${Date.now()}@test.com`,
    password: 'password123'
};

async function runTest() {
    try {
        console.log('Testing Registration...');
        const regRes = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(TEST_USER)
        });
        const regData = await regRes.json();
        console.log('Registration Response:', regRes.status, regData);

        if (!regRes.ok) throw new Error('Registration failed');

        console.log('Testing Login...');
        const loginRes = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(TEST_USER)
        });
        const loginData = await loginRes.json();
        console.log('Login Response:', loginRes.status, loginData);

        if (!loginRes.ok) throw new Error('Login failed');

        console.log('All tests passed!');
    } catch (err) {
        console.error('Test failed:', err.message);
    }
}

runTest();
