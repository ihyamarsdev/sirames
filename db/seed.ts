import 'dotenv/config';
import { db } from './index';
import { user, trainingProgram, school, userRoleEnum } from './schema/application';
import { generateId } from 'better-auth';

async function seed() {
    console.log('🌱 Starting database seeding...');

    try {
        // Create sample users for each role
        const sampleUsers = [
            {
                id: generateId(),
                name: 'Admin User',
                email: 'admin@example.com',
                role: userRoleEnum.enumValues[0], // admin
                emailVerified: true,
            },
            {
                id: generateId(),
                name: 'Sales Representative',
                email: 'sales@example.com',
                role: userRoleEnum.enumValues[1], // sales
                emailVerified: true,
            },
            {
                id: generateId(),
                name: 'Academic Coordinator',
                email: 'academic@example.com',
                role: userRoleEnum.enumValues[2], // academic
                emailVerified: true,
            },
            {
                id: generateId(),
                name: 'Implementation Specialist',
                email: 'implementation@example.com',
                role: userRoleEnum.enumValues[3], // implementation
                emailVerified: true,
            },
            {
                id: generateId(),
                name: 'Finance Manager',
                email: 'finance@example.com',
                role: userRoleEnum.enumValues[4], // finance
                emailVerified: true,
            },
        ];

        console.log('👥 Creating sample users...');
        await db.insert(user).values(sampleUsers).onConflictDoNothing();
        console.log(`✅ Created ${sampleUsers.length} sample users`);

        // Create sample training programs
        const samplePrograms = [
            {
                id: generateId(),
                name: 'Digital Literacy Fundamentals',
                description: 'Basic computer skills and internet usage for beginners',
                duration: 40, // hours
                cost: '2500.00',
                maxStudents: 30,
                metadata: {
                    level: 'beginner',
                    topics: ['Computer Basics', 'Internet Safety', 'Microsoft Office'],
                    materials: ['Laptop', 'Mouse', 'Notebook']
                }
            },
            {
                id: generateId(),
                name: 'Web Development Bootcamp',
                description: 'Introduction to HTML, CSS, and JavaScript',
                duration: 80, // hours
                cost: '5500.00',
                maxStudents: 25,
                metadata: {
                    level: 'intermediate',
                    topics: ['HTML5', 'CSS3', 'JavaScript ES6', 'Responsive Design'],
                    materials: ['Laptop', 'Text Editor', 'Internet Access']
                }
            },
            {
                id: generateId(),
                name: 'Data Science Essentials',
                description: 'Fundamentals of data analysis and visualization',
                duration: 60, // hours
                cost: '4500.00',
                maxStudents: 20,
                metadata: {
                    level: 'advanced',
                    topics: ['Statistics', 'Python', 'Machine Learning Basics', 'Data Visualization'],
                    materials: ['Laptop', 'Python IDE', 'Datasets']
                }
            },
        ];

        console.log('📚 Creating sample training programs...');
        await db.insert(trainingProgram).values(samplePrograms).onConflictDoNothing();
        console.log(`✅ Created ${samplePrograms.length} sample programs`);

        // Create sample schools
        const sampleSchools = [
            {
                id: generateId(),
                name: 'Sekolah Menengah Kebangsaan Bukit Indah',
                address: 'Jalan Bukit Indah 1',
                city: 'Kuala Lumpur',
                province: 'Wilayah Persekutuan',
                postalCode: '50480',
                phone: '+603-12345678',
                email: 'contact@smkbukitindah.edu.my',
                contactPerson: 'Puan Siti Aishah',
                contactTitle: 'Pengetua',
            },
            {
                id: generateId(),
                name: 'SMK Teknik Petaling Jaya',
                address: 'Jalan Teknik 1',
                city: 'Petaling Jaya',
                province: 'Selangor',
                postalCode: '47301',
                phone: '+603-87654321',
                email: 'info@smktechpj.edu.my',
                contactPerson: 'Encik Ahmad Razif',
                contactTitle: 'Guru Kanan Ko-Kurikulum',
            },
            {
                id: generateId(),
                name: 'Sekolah Kebangsaan Taman Megah',
                address: 'Jalan Megah 3',
                city: 'Shah Alam',
                province: 'Selangor',
                postalCode: '40000',
                phone: '+603-55557777',
                email: 'admin@sktmegah.edu.my',
                contactPerson: 'Puan Norhayati',
                contactTitle: 'Guru Besar',
            },
        ];

        console.log('🏫 Creating sample schools...');
        await db.insert(school).values(sampleSchools).onConflictDoNothing();
        console.log(`✅ Created ${sampleSchools.length} sample schools`);

        console.log('🎉 Database seeding completed successfully!');

    } catch (error) {
        console.error('❌ Error during seeding:', error);
        process.exit(1);
    }
}

if (require.main === module) {
    seed()
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
}

export { seed };