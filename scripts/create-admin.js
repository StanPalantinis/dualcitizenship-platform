const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')

const prisma = new PrismaClient()

async function createAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: 'a3mahalanabis@gmail.com' }
    })

    if (existingAdmin) {
      console.log('Admin user already exists!')
      return
    }

    // Hash password (using a default password - should be changed after first login)
    const hashedPassword = await bcrypt.hash('AdminBobby2024!', 10)

    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        email: 'a3mahalanabis@gmail.com',
        username: 'bobby',
        password: hashedPassword,
        verified: true,
        role: 'ADMIN'
      }
    })

    console.log('Admin user created successfully!')
    console.log('Email: a3mahalanabis@gmail.com')
    console.log('Username: bobby')
    console.log('Password: AdminBobby2024! (please change after first login)')
    console.log('Role: ADMIN')
    
  } catch (error) {
    console.error('Error creating admin user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createAdmin()
