import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { sendEmail, generateVerificationToken, generateVerificationEmail } from '@/lib/email'

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  username: z.string().min(3, 'Username must be at least 3 characters').max(20, 'Username must be less than 20 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, username, password } = signupSchema.parse(body)

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username }
        ]
      }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email or username already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Generate email verification token
    const emailVerificationToken = generateVerificationToken()
    const emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
        emailVerificationToken,
        emailVerificationExpires,
        verified: false, // Set to true for development, false for production
      }
    })

    // Send verification email
    let emailSent = false
    try {
      emailSent = await sendEmail({
        to: email,
        subject: 'Verify Your Email Address',
        html: generateVerificationEmail(username, emailVerificationToken)
      })
      if (emailSent) {
        console.log('Verification email sent successfully to:', email)
      }
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError)
      // Don't fail the registration if email fails
    }

    // Log verification info for development
    if (!emailSent) {
      console.log('🔗 Email verification token for', email, ':', emailVerificationToken)
      console.log('🔗 Verification URL: http://localhost:3000/auth/verify?token=' + emailVerificationToken)
    }

    return NextResponse.json(
      { 
        message: emailSent 
          ? 'User created successfully. Please check your email for verification.'
          : 'User created successfully. Email verification is temporarily disabled in development.',
        userId: user.id,
        developmentVerificationUrl: !emailSent ? `http://localhost:3000/auth/verify?token=${emailVerificationToken}` : undefined
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0].message },
        { status: 400 }
      )
    }

    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
