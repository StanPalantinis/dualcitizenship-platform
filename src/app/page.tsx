import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { MessageSquare, Heart, Users, Flag, Globe, HandHeart } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Flag className="h-16 w-16 text-orange-500 mr-4" />
            <div className="flex flex-col">
              <span className="text-orange-500 font-bold text-2xl">भारत</span>
              <span className="text-green-600 font-bold text-2xl">INDIA</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Dual Citizenship for{' '}
            <span className="text-orange-500">Indian Diaspora</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto">
            A humble effort from the Indian diaspora worldwide to request the Government of India 
            to consider <strong>dual citizenship</strong> for OCI holders. Join millions of overseas Indians 
            in advocating for the right to maintain our Indian identity while embracing our new homelands.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600">
                <Users className="mr-2 h-5 w-5" />
                Join the Movement
              </Button>
            </Link>
            <Link href="/forums">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-green-600 text-green-600 hover:bg-green-50">
                <MessageSquare className="mr-2 h-5 w-5" />
                Share Your Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
            Why Dual Citizenship Matters
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            OCI holders face numerous challenges without full citizenship rights. Join our community 
            to share experiences, build solidarity, and advocate for change.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-orange-200 dark:border-orange-800">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle className="text-orange-700 dark:text-orange-300">Community Discussions</CardTitle>
                <CardDescription>
                  Share your OCI challenges, visa hassles, property issues, and bureaucratic struggles. 
                  Connect with thousands facing similar situations worldwide.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-green-200 dark:border-green-800">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <HandHeart className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-green-700 dark:text-green-300">Support the Cause</CardTitle>
                <CardDescription>
                  Fund advocacy efforts, legal research, and community initiatives to present our case 
                  to the Government of India for dual citizenship consideration.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-blue-200 dark:border-blue-800">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-blue-700 dark:text-blue-300">Global Indian Network</CardTitle>
                <CardDescription>
                  Access exclusive member discussions, policy research, and coordinated advocacy 
                  efforts with Indians across USA, Canada, UK, Australia, and beyond.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-50 to-green-50 dark:from-gray-800 dark:to-gray-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Join the Movement for Dual Citizenship
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            <strong>15+ million</strong> Indians living abroad deserve the right to dual citizenship.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Help us present a united voice to the Government of India. Every story matters, every voice counts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                Join Our Community
              </Button>
            </Link>
            <Link href="/donate">
              <Button variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-50">
                <Heart className="mr-2 h-5 w-5" />
                Support the Cause
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Flag className="h-6 w-6 text-orange-500 mr-2" />
                <h3 className="text-lg font-semibold">Dual Citizenship Advocacy</h3>
              </div>
              <p className="text-gray-400">
                Uniting the Indian diaspora worldwide to advocate for dual citizenship rights 
                and maintain our connection with भारत माता.
              </p>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/forums" className="hover:text-orange-400">Discussion Forums</Link></li>
                <li><Link href="/members" className="hover:text-orange-400">Member Stories</Link></li>
                <li><Link href="/guidelines" className="hover:text-orange-400">Community Guidelines</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Advocacy</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/donate" className="hover:text-orange-400">Support the Cause</Link></li>
                <li><Link href="/contact" className="hover:text-orange-400">Contact Us</Link></li>
                <li><Link href="/research" className="hover:text-orange-400">Policy Research</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/privacy" className="hover:text-orange-400">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-orange-400">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Indian Diaspora for Dual Citizenship. A grassroots movement for our community.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
