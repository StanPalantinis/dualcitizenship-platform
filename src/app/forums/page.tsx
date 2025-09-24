'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  MessageSquare, 
  Plus, 
  Users, 
  Clock,
  Lock,
  TrendingUp,
  MessageCircle,
  Eye
} from 'lucide-react'

interface Topic {
  id: string
  title: string
  description: string
  createdAt: string
  category: string
  author: {
    username: string
    role: string
  }
  _count: {
    posts: number
  }
}

export default function ForumsPage() {
  const { data: session, status } = useSession()
  const [topics, setTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      setLoading(false)
      return
    }

    fetchTopics()
  }, [session, status])

  const fetchTopics = async () => {
    try {
      const response = await fetch('/api/forums/topics')
      if (response.ok) {
        const data = await response.json()
        setTopics(data.topics)
      } else {
        setError('Failed to load forum topics')
      }
    } catch (error) {
      setError('An error occurred while loading topics')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-6xl mx-auto py-12 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading forums...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-4xl mx-auto py-12 px-4">
          <div className="text-center">
            <Lock className="h-16 w-16 mx-auto mb-6 text-gray-400" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Community Advocacy Forums
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Join fellow OCI holders and Indian diaspora members in our mission for dual citizenship rights.
            </p>
            <Alert className="max-w-md mx-auto mb-8">
              <Lock className="h-4 w-4" />
              <AlertDescription>
                Connect with thousands of Indians worldwide sharing similar challenges. 
                Discuss OCI issues, visa hassles, and advocacy strategies together.
              </AlertDescription>
            </Alert>
            <div className="space-x-4">
              <Link href="/auth/signin">
                <Button size="lg">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button variant="outline" size="lg">
                  Join Community
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Dual Citizenship Advocacy Forums
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Welcome, {session.user?.username}! Share your OCI experiences and join our advocacy efforts.
              </p>
            </div>
            <Link href="/forums/new">
              <Button size="lg" className="flex items-center bg-orange-500 hover:bg-orange-600">
                <Plus className="mr-2 h-5 w-5" />
                Share Your Story
              </Button>
            </Link>
          </div>

          {/* Forum Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="border-orange-200">
              <CardContent className="p-6 text-center">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{topics.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">OCI Stories Shared</div>
              </CardContent>
            </Card>
            <Card className="border-green-200">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">1</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Diaspora Members Online</div>
              </CardContent>
            </Card>
            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {topics.reduce((total, topic) => total + topic._count.posts, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Community Responses</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <Alert className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Topics List */}
        <div className="space-y-4">
          {topics.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No topics yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Be the first to start a discussion in our community forums!
                </p>
                <Link href="/forums/new">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create First Topic
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            topics.map((topic) => (
              <Card key={topic.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Badge variant="outline" className="mr-2">
                          {topic.category}
                        </Badge>
                        <Badge 
                          variant={topic.author.role === 'ADMIN' ? 'destructive' : topic.author.role === 'MODERATOR' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {topic.author.role}
                        </Badge>
                      </div>
                      <Link href={`/forums/topic/${topic.id}`}>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white hover:text-blue-600 cursor-pointer mb-2">
                          {topic.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {topic.description}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <span className="mr-4">By {topic.author.username}</span>
                        <Clock className="h-4 w-4 mr-1" />
                        <span className="mr-4">
                          {new Date(topic.createdAt).toLocaleDateString()}
                        </span>
                        <MessageCircle className="h-4 w-4 mr-1" />
                        <span>{topic._count.posts} posts</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Link href={`/forums/topic/${topic.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
