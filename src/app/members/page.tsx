'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  MessageSquare, 
  Heart, 
  Calendar,
  Crown,
  Shield,
  Settings
} from 'lucide-react'

export default function MembersPage() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!session) {
    redirect('/auth/signin')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome, {session.user.username}!
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Your dashboard for dual citizenship advocacy and community engagement.
          </p>
        </div>

        {/* User Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Member Status</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Badge variant={session.user.role === 'ADMIN' ? 'default' : 'secondary'}>
                  {session.user.role === 'ADMIN' && <Crown className="mr-1 h-3 w-3" />}
                  {session.user.role === 'MODERATOR' && <Shield className="mr-1 h-3 w-3" />}
                  {session.user.role}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Forum Posts</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Start participating!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Advocacy Support</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$0</div>
              <p className="text-xs text-muted-foreground">Contributed to dual citizenship cause</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Member Since</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Today</div>
              <p className="text-xs text-muted-foreground">Welcome!</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-700">OCI Community Forums</CardTitle>
              <CardDescription>
                Share your experiences, challenges, and join advocacy discussions with fellow OCI holders
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium">Open Forums</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    General discussions about dual citizenship and OCI challenges
                  </p>
                </div>
                <Link href="/forums">
                  <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">Browse</Button>
                </Link>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium">Members Only</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Private advocacy strategies and sensitive discussions
                  </p>
                </div>
                <Link href="/forums/members">
                  <Button className="bg-orange-500 hover:bg-orange-600">Access</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-700">Support Dual Citizenship Advocacy</CardTitle>
              <CardDescription>
                Help fund legal research, policy advocacy, and community outreach efforts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium">Fund the Movement</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Support advocacy, legal research, and lobbying efforts
                  </p>
                </div>
                <Link href="/donate">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Heart className="mr-2 h-4 w-4" />
                    Donate
                  </Button>
                </Link>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium">Donation History</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    View your past contributions
                  </p>
                </div>
                <Button variant="outline">View History</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Account Management */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>
                Manage your profile and account preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/profile">
                  <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </Link>
                <Button variant="outline">
                  <Shield className="mr-2 h-4 w-4" />
                  Privacy Settings
                </Button>
                <Button variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Notification Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
