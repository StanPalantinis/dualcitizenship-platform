'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Heart, 
  CreditCard, 
  Shield,
  Users,
  Target,
  Gift
} from 'lucide-react'

const predefinedAmounts = [10, 25, 50, 100, 250, 500]

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount(null)
  }

  const getAmount = () => {
    if (selectedAmount) return selectedAmount
    if (customAmount) return parseFloat(customAmount)
    return 0
  }

  const handleDonate = async () => {
    const amount = getAmount()
    if (amount < 1) {
      setError('Please enter a valid donation amount')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(amount * 100), // Convert to cents
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session')
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url
    } catch (error) {
      console.error('Donation error:', error)
      setError('Failed to process donation. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Fund Our Dual Citizenship Advocacy
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Your contributions directly fund legal research, policy advocacy, community outreach, 
            and lobbying efforts to secure dual citizenship rights for the Indian diaspora.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Donation Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-orange-700">
                <Heart className="mr-2 h-5 w-5 text-orange-500" />
                Support Dual Citizenship Rights
              </CardTitle>
              <CardDescription>
                Every dollar helps us advocate for the 15+ million OCI holders worldwide
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Predefined Amounts */}
              <div>
                <Label className="text-base font-medium mb-3 block">Quick Select</Label>
                <div className="grid grid-cols-3 gap-3">
                  {predefinedAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant={selectedAmount === amount ? "default" : "outline"}
                      onClick={() => handleAmountSelect(amount)}
                      disabled={isLoading}
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div>
                <Label htmlFor="customAmount" className="text-base font-medium">
                  Custom Amount
                </Label>
                <div className="relative mt-2">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <Input
                    id="customAmount"
                    type="number"
                    placeholder="0.00"
                    className="pl-8"
                    value={customAmount}
                    onChange={(e) => handleCustomAmountChange(e.target.value)}
                    disabled={isLoading}
                    min="1"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Donation Summary */}
              {getAmount() > 0 && (
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">Total Donation:</span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${getAmount().toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* Donate Button */}
              <Button 
                onClick={handleDonate}
                disabled={isLoading || getAmount() < 1}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-5 w-5" />
                    Donate ${getAmount().toFixed(2)}
                  </>
                )}
              </Button>

              {/* Security Notice */}
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mt-4">
                <Shield className="mr-2 h-4 w-4" />
                Secure payment processing powered by Stripe
              </div>
            </CardContent>
          </Card>

          {/* Impact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="mr-2 h-5 w-5 text-orange-500" />
                  How Your Donation Helps
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 dark:text-orange-400 font-bold">$25</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Legal Research</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Funds policy research and legal documentation efforts
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400 font-bold">$100</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Advocacy Campaigns</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Supports outreach to Indian government officials and MPs
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 dark:text-blue-400 font-bold">$500</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Community Outreach</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Enables global diaspora coordination and events
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <Users className="mr-2 h-5 w-5 text-green-500" />
                  Our Mission Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">15+ Million</div>
                  <p className="text-sm text-gray-600">OCI holders worldwide who could benefit</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">50+ Countries</div>
                  <p className="text-sm text-gray-600">Where Indian diaspora communities exist</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">Together</div>
                  <p className="text-sm text-gray-600">We can make dual citizenship a reality</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gift className="mr-2 h-5 w-5 text-yellow-500" />
                  Donor Recognition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                  Recognition on our advocacy contributors page
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                  Access to exclusive policy research updates
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                  Priority updates on advocacy progress
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                  Invitation to community strategy discussions
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
