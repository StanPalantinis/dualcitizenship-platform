'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Heart, Home, Receipt } from 'lucide-react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [isVerifying, setIsVerifying] = useState(true)
  const [verificationError, setVerificationError] = useState('')
  const [donation, setDonation] = useState<{
    id: string;
    amount: number;
    createdAt: string;
    currency: string;
  } | null>(null)

  useEffect(() => {
    if (sessionId) {
      verifyDonation()
    } else {
      setIsVerifying(false)
      setVerificationError('No session ID found')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId])

  const verifyDonation = async () => {
    try {
      const response = await fetch('/api/donations/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
      })

      if (response.ok) {
        const data = await response.json()
        setDonation(data.donation)
        setIsVerifying(false)
      } else {
        setVerificationError('Failed to verify donation')
        setIsVerifying(false)
      }
    } catch (error) {
      console.error('Error verifying donation:', error)
      setVerificationError('An error occurred during verification')
      setIsVerifying(false)
    }
  }

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">
                Verifying your donation...
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (verificationError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6">
              <p className="text-red-600 dark:text-red-400 mb-4">
                {verificationError}
              </p>
              <Link href="/donate">
                <Button>Return to Donation Page</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Success Icon */}
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900 mb-6">
            <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
          </div>

          {/* Success Message */}
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Thank You for Your Donation!
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Your generous contribution helps us maintain and improve our community platform. 
            We truly appreciate your support!
          </p>

          {/* Success Details */}
          <Card className="max-w-2xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-center">
                <Heart className="mr-2 h-5 w-5 text-red-500" />
                Donation Confirmed
              </CardTitle>
              <CardDescription>
                Your payment has been successfully processed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {donation && (
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Amount:</span>
                      <span className="text-green-600 dark:text-green-400 font-bold">
                        ${donation.amount.toFixed(2)} {donation.currency.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Donation ID:</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {donation.id}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Date:</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(donation.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p className="flex items-center justify-center mb-2">
                  <Receipt className="mr-1 h-4 w-4" />
                  A receipt has been sent to your email address
                </p>
                <p className="text-center">
                  You will receive a receipt via email shortly. If you have any questions about your donation, 
                  please contact our support team.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <Home className="h-8 w-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                <h3 className="font-medium mb-2">Explore Forums</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Join discussions in our community forums
                </p>
                <Link href="/forums">
                  <Button variant="outline" size="sm">
                    Visit Forums
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Receipt className="h-8 w-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
                <h3 className="font-medium mb-2">Members Area</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Access exclusive donor benefits
                </p>
                <Link href="/members">
                  <Button variant="outline" size="sm">
                    Members Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Heart className="h-8 w-8 mx-auto mb-2 text-red-600 dark:text-red-400" />
                <h3 className="font-medium mb-2">Share the Love</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Invite friends to join our community
                </p>
                <Button variant="outline" size="sm">
                  Share Community
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Return Home */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg">
                <Home className="mr-2 h-5 w-5" />
                Return Home
              </Button>
            </Link>
            <Link href="/members">
              <Button variant="outline" size="lg">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DonationSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">
                Loading...
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
