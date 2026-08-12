const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function verify() {
    try {
        const email = 'reception@hospital.com';
        const password = 'password123';

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            console.log('User not found');
            return;
        }

        const isMatch = await bcrypt.compare(password, user.password);
        console.log(`Password match for ${email}:`, isMatch);
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

verify();
