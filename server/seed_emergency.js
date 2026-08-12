const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding emergency data...');

    // 1. Delete existing records if any
    await prisma.ambulanceBooking.deleteMany();
    await prisma.ambulance.deleteMany();
    await prisma.icuBedStatus.deleteMany();
    await prisma.sOSAlert.deleteMany();
    await prisma.disasterAlert.deleteMany();
    await prisma.medicationReminder.deleteMany();

    // 2. Seed Ambulances
    const ambulances = [
        { driverName: 'Rajesh Kumar', driverPhone: '9876543210', vehicleNumber: 'TS 09 EA 1234', lat: 17.3890, lng: 78.4850, status: 'AVAILABLE' },
        { driverName: 'Amit Singh', driverPhone: '9876543211', vehicleNumber: 'TS 09 EB 5678', lat: 17.4000, lng: 78.5000, status: 'AVAILABLE' },
        { driverName: 'Sanjay Dutt', driverPhone: '9876543212', vehicleNumber: 'TS 09 EC 9012', lat: 17.3750, lng: 78.4700, status: 'AVAILABLE' },
        { driverName: 'Vijay Varma', driverPhone: '9876543213', vehicleNumber: 'TS 09 ED 3456', lat: 17.3950, lng: 78.4600, status: 'AVAILABLE' },
        { driverName: 'Arjun Reddy', driverPhone: '9876543214', vehicleNumber: 'TS 09 EE 7890', lat: 17.4100, lng: 78.4800, status: 'AVAILABLE' },
    ];

    for (const amb of ambulances) {
        await prisma.ambulance.create({ data: amb });
    }
    console.log('Ambulances seeded.');

    // 3. Seed ICU Bed Status
    const hospitals = [
        { hospitalName: 'Apollo Hospitals, Jubilee Hills', totalBeds: 50, occupiedBeds: 42, lat: 17.4200, lng: 78.4100, distance: 3.5 },
        { hospitalName: 'Yashoda Hospitals, Secunderabad', totalBeds: 40, occupiedBeds: 38, lat: 17.4400, lng: 78.5000, distance: 8.2 },
        { hospitalName: 'Care Hospitals, Banjara Hills', totalBeds: 30, occupiedBeds: 15, lat: 17.4150, lng: 78.4450, distance: 2.1 },
        { hospitalName: 'KIMS Hospitals, Secunderabad', totalBeds: 60, occupiedBeds: 58, lat: 17.4350, lng: 78.4850, distance: 6.4 },
        { hospitalName: 'Continental Hospitals, Gachibowli', totalBeds: 45, occupiedBeds: 20, lat: 17.4250, lng: 78.3400, distance: 12.0 },
    ];

    for (const hosp of hospitals) {
        await prisma.icuBedStatus.create({ data: hosp });
    }
    console.log('Hospitals & ICU beds seeded.');

    // 4. Seed Disaster Alerts
    await prisma.disasterAlert.create({
        data: {
            title: 'Flood Alert - Musi River Overflow',
            description: 'Due to continuous heavy rains, Musi river is overflowing. Residents near low-lying areas are advised to relocate to safety immediately.',
            severity: 'CRITICAL',
            affectedAreas: 'Begumpet, Malakpet, Amberpet, Himayatnagar',
            evacuationRoute: 'Move towards Jubilee Hills or Gachibowli via Outer Ring Road.',
            isActive: true
        }
    });
    console.log('Disaster alert seeded.');

    // 5. Seed Medication Reminders for Patient Profile 1
    const reminders = [
        { patientId: 1, medicineName: 'Atorvastatin (Lipitor)', dosage: '10mg - 1 tablet', time: '08:00 AM', taken: false },
        { patientId: 1, medicineName: 'Metformin (Glucophage)', dosage: '500mg - 1 tablet', time: '02:00 PM', taken: false },
        { patientId: 1, medicineName: 'Amlodipine (Norvasc)', dosage: '5mg - 1 tablet', time: '09:00 PM', taken: false },
    ];

    for (const rem of reminders) {
        await prisma.medicationReminder.create({ data: rem });
    }
    console.log('Medication reminders seeded.');
}

main()
    .catch(e => console.error(e))
    .finally(() => prisma.$disconnect());
