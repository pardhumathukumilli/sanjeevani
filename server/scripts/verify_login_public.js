

const login = async () => {
    try {
        const response = await fetch('https://warm-games-flow.loca.lt/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@hospital.com',
                password: 'password123',
                role: 'ADMIN'
            })
        });

        const data = await response.json();

        if (response.ok) {
            console.log('Login Success:', data);
        } else {
            console.error('Login Failed:', response.status, data);
        }
    } catch (error) {
        console.error('Login Error:', error.message);
    }
};

login();
