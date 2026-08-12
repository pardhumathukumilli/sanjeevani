
const fs = require('fs');

async function testAdminFlow() {
    const baseURL = 'http://localhost:5000/api';

    console.log('1. Attempting Login as Admin...');
    try {
        const loginRes = await fetch(`${baseURL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@hospital.com',
                password: 'password123'
            })
        });

        console.log(`Login Status: ${loginRes.status}`);
        if (!loginRes.ok) {
            const err = await loginRes.text();
            console.error('Login Failed:', err);
            return;
        }

        const cookieHeader = loginRes.headers.get('set-cookie');
        console.log('Login Success. Cookies:', cookieHeader);

        console.log('\n2. Fetching Users...');
        const usersRes = await fetch(`${baseURL}/admin/users`, {
            method: 'GET',
            headers: {
                'Cookie': cookieHeader || ''
            }
        });

        console.log(`Fetch Users Status: ${usersRes.status}`);
        if (!usersRes.ok) {
            const err = await usersRes.text();
            console.error('Fetch Users Failed:', err);
        } else {
            const users = await usersRes.json();
            console.log(`Successfully fetched ${users.length} users.`);
            console.log('Sample User:', users[0]);
        }

    } catch (e) {
        console.error('Network or Script Error:', e);
    }
}

testAdminFlow();
