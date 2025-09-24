import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import Stripe from 'stripe'
import { sendEmail } from '@/lib/email'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json()

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 })
    }

    // Retrieve the checkout session from Stripe
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId)

    if (checkoutSession.payment_status !== 'paid') {
      return NextResponse.json({ error: 'Payment not completed' }, { status: 400 })
    }

    // Check if donation already exists
    const existingDonation = await prisma.donation.findFirst({
      where: { stripePaymentIntentId: checkoutSession.payment_intent as string }
    })

    if (existingDonation) {
      return NextResponse.json({ 
        success: true, 
        donation: existingDonation,
        alreadyRecorded: true 
      })
    }

    const { userId, userEmail } = checkoutSession.metadata!
    const amount = checkoutSession.amount_total! / 100 // Convert from cents

    let donationData
    if (userId !== 'anonymous') {
      donationData = {
        amount: checkoutSession.amount_total!, // Store in cents
        currency: checkoutSession.currency!,
        stripePaymentIntentId: checkoutSession.payment_intent as string,
        status: 'COMPLETED' as const,
        userId: userId,
      }
    } else {
      donationData = {
        amount: checkoutSession.amount_total!, // Store in cents
        currency: checkoutSession.currency!,
        stripePaymentIntentId: checkoutSession.payment_intent as string,
        status: 'COMPLETED' as const,
      }
    }

    const donation = await prisma.donation.create({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: donationData as any,
    })

    // Send receipt email
    if (userEmail && userEmail !== 'anonymous') {
      await sendReceiptEmail(userEmail, {
        id: donation.id,
        amount: amount,
        createdAt: donation.createdAt,
        currency: donation.currency,
        sessionId: sessionId,
      })
    }

    console.log('Donation recorded successfully:', donation.id)

    return NextResponse.json({ 
      success: true, 
      donation: {
        id: donation.id,
        amount: amount,
        currency: donation.currency,
        createdAt: donation.createdAt,
      }
    })
  } catch (error) {
    console.error('Error processing donation verification:', error)
    return NextResponse.json(
      { error: 'Failed to verify donation' },
      { status: 500 }
    )
  }
}

async function sendReceiptEmail(email: string, donation: { id: string; amount: number; createdAt: Date; currency: string; sessionId: string }) {
  const receiptHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Donation Receipt</title>
        <style>
            body { 
                font-family: Arial, sans-serif; 
                line-height: 1.6; 
                color: #333; 
                max-width: 600px; 
                margin: 0 auto; 
                padding: 20px; 
            }
            .header { 
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                color: white; 
                padding: 30px; 
                text-align: center; 
                border-radius: 8px 8px 0 0; 
            }
            .content { 
                background: #f8f9fa; 
                padding: 30px; 
                border-radius: 0 0 8px 8px; 
            }
            .receipt-details { 
                background: white; 
                padding: 20px; 
                border-radius: 8px; 
                margin: 20px 0; 
                border-left: 4px solid #667eea; 
            }
            .amount { 
                font-size: 24px; 
                font-weight: bold; 
                color: #667eea; 
            }
            .footer { 
                text-align: center; 
                margin-top: 30px; 
                padding-top: 20px; 
                border-top: 1px solid #ddd; 
                color: #666; 
            }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>Thank You for Your Donation!</h1>
            <p>Your generous contribution helps support our community</p>
        </div>
        
        <div class="content">
            <p>Dear Supporter,</p>
            
            <p>We've received your donation and want to express our heartfelt gratitude. Your support makes a real difference in our community.</p>
            
            <div class="receipt-details">
                <h3>Donation Receipt</h3>
                <p><strong>Donation ID:</strong> ${donation.id}</p>
                <p><strong>Amount:</strong> <span class="amount">$${donation.amount.toFixed(2)}</span></p>
                <p><strong>Date:</strong> ${new Date(donation.createdAt).toLocaleDateString()}</p>
                <p><strong>Payment Method:</strong> ${donation.currency.toUpperCase()} via Stripe</p>
                <p><strong>Transaction ID:</strong> ${donation.sessionId}</p>
            </div>
            
            <p>This receipt serves as confirmation of your donation. Please keep this for your records.</p>
            
            <p>If you have any questions about your donation, please don't hesitate to contact us.</p>
            
            <p>With gratitude,<br>The Community Team</p>
        </div>
        
        <div class="footer">
            <p>This is an automated receipt. Please do not reply to this email.</p>
            <p>&copy; ${new Date().getFullYear()} Community Platform. All rights reserved.</p>
        </div>
    </body>
    </html>
  `

  const success = await sendEmail({
    to: email,
    subject: 'Thank you for your donation - Receipt included',
    html: receiptHtml,
  })

  if (!success) {
    console.error('Failed to send donation receipt email to:', email)
    // For development, at least log the receipt
    console.log('DONATION RECEIPT (email failed):')
    console.log(`Amount: $${donation.amount.toFixed(2)}`)
    console.log(`Date: ${new Date(donation.createdAt).toLocaleDateString()}`)
    console.log(`Transaction ID: ${donation.sessionId}`)
  }
}
