import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { PrismaClient } from '@prisma/client'
import { sendEmail } from '@/lib/email'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

const prisma = new PrismaClient()
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret)
  } catch (err: unknown) {
    const error = err as Error
    console.error(`Webhook signature verification failed:`, error.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session
      await handleSuccessfulPayment(session)
      break
    default:
      console.log(`Unhandled event type ${event.type}`)
  }

  return NextResponse.json({ received: true })
}

async function handleSuccessfulPayment(session: Stripe.Checkout.Session) {
  try {
    const { userId, userEmail } = session.metadata!
    const amount = session.amount_total! / 100 // Convert from cents to dollars

    // Create donation data based on whether we have a user or not
    let donationData: {
      amount: number;
      currency: string;
      stripePaymentIntentId: string;
      userId: string;
      status: 'COMPLETED';
    }
    if (userId && userId !== 'anonymous') {
      donationData = {
        amount: Math.round(amount * 100), // Convert to cents
        currency: session.currency!,
        stripePaymentIntentId: session.payment_intent as string,
        userId: userId,
        status: 'COMPLETED',
      }
    } else {
      // For anonymous donations, we need a default user or handle differently
      // For now, let's skip saving to database for anonymous users
      console.log('Anonymous donation received:', { amount, currency: session.currency })
      
      // Still send receipt email if available
      if (userEmail && userEmail !== 'anonymous') {
        await sendReceiptEmail(userEmail, {
          id: 'anonymous-' + session.id,
          amount: amount,
          createdAt: new Date(),
          currency: session.currency!,
          sessionId: session.id,
        })
      }
      return
    }

    // Save donation to database
    const donation = await prisma.donation.create({
      data: donationData,
    })

    // Send receipt email
    if (userEmail && userEmail !== 'anonymous') {
      await sendReceiptEmail(userEmail, {
        id: donation.id,
        amount: amount,
        createdAt: donation.createdAt,
        currency: donation.currency,
        sessionId: session.id,
      })
    }

    console.log('Donation processed successfully:', donation.id)
  } catch (error) {
    console.error('Error processing donation:', error)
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
