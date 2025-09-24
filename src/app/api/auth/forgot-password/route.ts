import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import sgMail from '@sendgrid/mail'
import crypto from 'crypto'

const prisma = new PrismaClient()

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY!)

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email }
    })

    // Always return success to prevent email enumeration attacks
    if (!user) {
      return NextResponse.json(
        { message: 'If an account with that email exists, you will receive a password reset email shortly.' },
        { status: 200 }
      )
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetTokenExpiry = new Date(Date.now() + 3600000) // 1 hour from now

    // Save reset token to database
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordResetToken: resetToken,
        passwordResetExpires: resetTokenExpiry
      }
    })

    // Create reset URL
    const resetUrl = `${process.env.NEXTAUTH_URL}/auth/reset-password?token=${resetToken}`

    // Send email
    const msg = {
      to: email,
      from: 'bookings@alliedchauffeur.com.au',
      subject: 'Password Reset - Dual Citizenship Advocacy Platform',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #f97316; margin: 0;">🇮🇳 Dual Citizenship Rights</h1>
            <p style="color: #16a34a; font-weight: bold; margin: 5px 0;">Advocating for 15+ Million OCI Holders</p>
          </div>
          
          <h2 style="color: #374151;">Password Reset Request</h2>
          
          <p style="color: #374151; line-height: 1.6;">
            Hello ${user.username},
          </p>
          
          <p style="color: #374151; line-height: 1.6;">
            We received a request to reset your password for your account on our Dual Citizenship Advocacy Platform.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" 
               style="background-color: #f97316; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
              Reset Your Password
            </a>
          </div>
          
          <p style="color: #374151; line-height: 1.6;">
            This link will expire in 1 hour for security reasons. If you didn't request this password reset, you can safely ignore this email.
          </p>
          
          <p style="color: #374151; line-height: 1.6;">
            If the button doesn't work, copy and paste this link into your browser:
          </p>
          <p style="color: #16a34a; word-break: break-all; margin: 10px 0;">
            ${resetUrl}
          </p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          
          <p style="color: #6b7280; font-size: 14px; text-align: center;">
            Together, we advocate for dual citizenship rights for the Indian diaspora.<br>
            For questions about your account, contact us at <strong>a3mahalanabis@gmail.com</strong><br>
            <em>This email was sent from our secure platform notification system.</em>
          </p>
        </div>
      `
    }

    await sgMail.send(msg)

    return NextResponse.json(
      { message: 'If an account with that email exists, you will receive a password reset email shortly.' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Forgot password error:', error)
    
    // Provide more specific error information for debugging
    if (error && typeof error === 'object' && 'code' in error && error.code === 403) {
      console.error('SendGrid 403 Error - likely sender verification issue')
      return NextResponse.json(
        { error: 'Email service configuration error. Please contact administrator at a3mahalanabis@gmail.com' },
        { status: 500 }
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error. Please try again or contact support.' },
      { status: 500 }
    )
  }
}
