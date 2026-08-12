
const login = async () => {
    try {
        console.log('Attempting login to: https://grumpy-seals-hear.loca.lt/api/auth/login');
        const response = await fetch('https://grumpy-seals-hear.loca.lt/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Bypass-Tunnel-Reminder': 'true' // Attempting bypass
            },
            body: JSON.stringify({
                email: 'admin@hospital.com',
                password: 'password123',
                role: 'ADMIN'
            })
        });

        const contentType = response.headers.get('content-type');
        console.log('Status:', response.status);
        console.log('Content-Type:', contentType);

        const text = await response.text();
        console.log('Raw Response Body (First 500 chars):');
        console.log(text.substring(0, 500));

    } catch (error) {
        console.error('Fetch Error:', error.message);
    }
};

login();
