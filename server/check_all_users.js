const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function showAccounts() {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, email: true, role: true }
        });
        console.log('--- ALL VALIDATED ACCOUNTS ---');
        users.forEach(u => console.log(`Role: ${u.role.padEnd(12)} | Email: ${u.email}`));
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

showAccounts();
