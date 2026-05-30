const TEST_USER = {
    email: `test${Date.now()}@test.com`,
    password: 'password123'
};

async function runTest() {
    try {
        console.log('Registering...');
        const regRes = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(TEST_USER)
        });
        const regData = await regRes.json();
        const token = regData.token;

        if (!token) throw new Error('No token after registration');

        console.log('Testing getMe...');
        const meRes = await fetch('http://localhost:5000/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const meData = await meRes.json();
        console.log('getMe:', meRes.status, meData);

        if (!meRes.ok) throw new Error('getMe failed');

        console.log('Testing getAllProgress...');
        const progRes = await fetch('http://localhost:5000/api/progress', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const progData = await progRes.json();
        console.log('getAllProgress:', progRes.status, progData);

        if (!progRes.ok) throw new Error('getAllProgress failed');

        console.log('All tests passed!');
    } catch (err) {
        console.error('Test failed:', err.message);
    }
}

runTest();
