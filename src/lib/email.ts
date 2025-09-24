import sgMail from '@sendgrid/mail'
import crypto from 'crypto'

if (!process.env.SENDGRID_API_KEY) {
  throw new Error('SENDGRID_API_KEY is not defined')
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail(options: EmailOptions) {
  try {
    const msg = {
      to: options.to,
      from: {
        email: 'bookings@alliedchauffeur.com.au', // Use a verified sender or sandbox domain
        name: 'Community Platform'
      },
      subject: options.subject,
      html: options.html,
    }

    await sgMail.send(msg)
    console.log('Email sent successfully to:', options.to)
    return true
  } catch (error: unknown) {
    const emailError = error as { code?: number; response?: { body?: string } }
    console.error('Error sending email:', emailError)
    // For development, log the verification token so we can test manually
    if (emailError?.code === 403) {
      console.log('🚨 SendGrid email verification required. Using development mode...')
      console.log('📧 Would send email to:', options.to)
      console.log('📧 Subject:', options.subject)
      return false
    }
    throw error
  }
}

export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

export function generateVerificationEmail(username: string, token: string): string {
  const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/verify?token=${token}`
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Verify Your Email</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: white; padding: 30px; border: 1px solid #e9ecef; }
        .footer { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; }
        .btn { display: inline-block; padding: 12px 24px; background-color: #007bff; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        .btn:hover { background-color: #0056b3; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Our Community!</h1>
        </div>
        <div class="content">
          <p>Hello ${username},</p>
          <p>Thank you for joining our community! To complete your registration and activate your account, please verify your email address by clicking the button below:</p>
          <p style="text-align: center;">
            <a href="${verificationUrl}" class="btn">Verify Email Address</a>
          </p>
          <p>If the button doesn't work, you can also copy and paste this link into your browser:</p>
          <p><a href="${verificationUrl}">${verificationUrl}</a></p>
          <p>This verification link will expire in 24 hours.</p>
          <p>If you didn't create an account with us, please ignore this email.</p>
          <p>Best regards,<br>The Community Team</p>
        </div>
        <div class="footer">
          <p>© 2024 Your Website. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export function generatePasswordResetEmail(username: string, token: string): string {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${token}`
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Reset Your Password</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: white; padding: 30px; border: 1px solid #e9ecef; }
        .footer { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; }
        .btn { display: inline-block; padding: 12px 24px; background-color: #dc3545; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        .btn:hover { background-color: #c82333; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Password Reset Request</h1>
        </div>
        <div class="content">
          <p>Hello ${username},</p>
          <p>We received a request to reset your password. If you made this request, click the button below to reset your password:</p>
          <p style="text-align: center;">
            <a href="${resetUrl}" class="btn">Reset Password</a>
          </p>
          <p>If the button doesn't work, you can also copy and paste this link into your browser:</p>
          <p><a href="${resetUrl}">${resetUrl}</a></p>
          <p>This reset link will expire in 1 hour.</p>
          <p>If you didn't request a password reset, please ignore this email. Your password will remain unchanged.</p>
          <p>Best regards,<br>The Community Team</p>
        </div>
        <div class="footer">
          <p>© 2024 Your Website. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `
}
