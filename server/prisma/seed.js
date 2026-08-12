
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    const passwordHash = await bcrypt.hash('password123', 10);

    // 1. Create Admin
    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@hospital.com' },
        update: {},
        create: {
            email: 'admin@hospital.com',
            password: passwordHash,
            role: 'ADMIN',
            adminProfile: {
                create: {
                    fullName: 'Super Admin',
                },
            },
        },
    });
    console.log('Admin created:', adminUser.email);

    // 2. Create Receptionist
    const receptionistUser = await prisma.user.upsert({
        where: { email: 'reception@hospital.com' },
        update: {},
        create: {
            email: 'reception@hospital.com',
            password: passwordHash,
            role: 'RECEPTIONIST',
            receptionistProfile: {
                create: {
                    fullName: 'Front Desk One',
                },
            },
        },
    });
    console.log('Receptionist created:', receptionistUser.email);

    // 3. Create Doctors (Indian Context)
    const doctorSpecializations = [
        { name: 'Dr. Ramesh Sharma', spec: 'General Practice', qual: 'MBBS, MD' },
        { name: 'Dr. Priya Iyer', spec: 'Cardiology', qual: 'MD, DM' },
        { name: 'Dr. Suresh Patil', spec: 'Neurology', qual: 'MD, DM' },
        { name: 'Dr. Anjali Desai', spec: 'Dermatology', qual: 'MD' },
        { name: 'Dr. Vikram Singh', spec: 'Orthopedics', qual: 'MS' },
        { name: 'Dr. Neha Gupta', spec: 'Pediatrics', qual: 'MD' },
        { name: 'Dr. Amit Verma', spec: 'Diagnostic Medicine', qual: 'MD' },
    ];

    for (const doc of doctorSpecializations) {
        // Create email from name (e.g., dr.ramesh@hospital.com)
        const email = `${doc.name.split(' ')[1].toLowerCase()}@hospital.com`;
        await prisma.user.upsert({
            where: { email },
            update: {},
            create: {
                email,
                password: passwordHash,
                role: 'DOCTOR',
                doctorProfile: {
                    create: {
                        fullName: doc.name,
                        specialization: doc.spec,
                        qualification: doc.qual,
                        department: doc.spec,
                        isAvailable: true
                    },
                },
            },
        });
        console.log('Doctor created:', email);
    }

    // 4. Create 50 Dummy Patients (Indian Names)
    console.log('Generating 50 dummy patients...');
    const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Gauri', 'Nisha', 'Riya', 'Pooja', 'Neha'];
    const lastNames = ['Kumar', 'Singh', 'Sharma', 'Patel', 'Das', 'Gupta', 'Rao', 'Reddy', 'Nair', 'Verma', 'Yadav', 'Mishra', 'Joshi', 'Mehta', 'Malhotra'];

    for (let i = 1; i <= 50; i++) {
        const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const email = `patient${i}@example.com`;

        await prisma.user.upsert({
            where: { email },
            update: {},
            create: {
                email,
                password: passwordHash,
                role: 'PATIENT',
                mobile: `98765${i.toString().padStart(5, '0')}`, // Indian Mobile Format
                patientProfile: {
                    create: {
                        fullName: `${fName} ${lName}`,
                        age: Math.floor(Math.random() * 60) + 18, // 18-78
                        gender: Math.random() > 0.5 ? 'Male' : 'Female',
                        bloodGroup: Math.random() > 0.5 ? 'O+' : 'B+',
                    },
                },
            },
        });
    }
    console.log('50 Dummy Patients created.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
