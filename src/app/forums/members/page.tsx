'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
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
  Eye,
  Crown,
  Shield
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

export default function MembersOnlyForumsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [topics, setTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/signin?callbackUrl=/forums/members')
      return
    }

    fetchMembersTopics()
  }, [session, status, router])

  const fetchMembersTopics = async () => {
    try {
      const response = await fetch('/api/forums/topics?membersOnly=true')
      if (response.ok) {
        const data = await response.json()
        setTopics(data.topics || [])
      } else {
        setError('Failed to load member topics')
      }
    } catch (error) {
      setError('An error occurred while loading member topics')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-6xl mx-auto py-12 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading member forums...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center">
                <Lock className="mr-3 h-8 w-8 text-purple-600" />
                Members Only Forum
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Exclusive discussions for verified community members
              </p>
            </div>
            <Link href="/forums/new?membersOnly=true">
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="mr-2 h-4 w-4" />
                New Member Topic
              </Button>
            </Link>
          </div>
        </div>

        {/* Verification Badge */}
        <Card className="mb-6 bg-purple-50 border-purple-200 dark:bg-purple-900/20 dark:border-purple-800">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center text-center">
              <Crown className="h-6 w-6 text-purple-600 mr-2" />
              <span className="text-purple-800 dark:text-purple-200 font-medium">
                Welcome to the exclusive members area! Only verified community members can access these discussions.
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-100" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-purple-100">Active Members</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <MessageSquare className="h-8 w-8 text-indigo-100" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-indigo-100">Member Topics</p>
                  <p className="text-2xl font-bold">{topics.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-pink-100" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-pink-100">This Week</p>
                  <p className="text-2xl font-bold">0</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-green-100" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-green-100">Your Posts</p>
                  <p className="text-2xl font-bold">0</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Topics */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Recent Member Discussions
            </h2>
            <div className="flex items-center space-x-2">
              <Link href="/forums" className="text-gray-500 hover:text-gray-700 text-sm">
                ← Back to Public Forums
              </Link>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {topics.length === 0 && !error && (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No member topics yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Be the first to start a discussion in the members-only area!
                </p>
                <Link href="/forums/new?membersOnly=true">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create First Topic
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {topics.map((topic) => (
            <Card key={topic.id} className="hover:shadow-md transition-shadow border-l-4 border-l-purple-500">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Lock className="h-4 w-4 text-purple-600" />
                      <Badge variant="outline" className="text-purple-600 border-purple-300">
                        {topic.category}
                      </Badge>
                      <Badge className="bg-purple-100 text-purple-800">
                        Members Only
                      </Badge>
                    </div>
                    <Link href={`/forums/topic/${topic.id}`} className="group">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors mb-1">
                        {topic.title}
                      </h3>
                    </Link>
                    {topic.description && (
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                        {topic.description}
                      </p>
                    )}
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-4">
                      <div className="flex items-center">
                        {topic.author.role === 'ADMIN' && <Crown className="h-3 w-3 mr-1 text-yellow-600" />}
                        {topic.author.role === 'MODERATOR' && <Shield className="h-3 w-3 mr-1 text-blue-600" />}
                        <span className="font-medium">{topic.author.username}</span>
                        <Badge variant="secondary" className="text-xs ml-1">
                          {topic.author.role}
                        </Badge>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>{new Date(topic.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="h-3 w-3 mr-1" />
                        <span>{topic._count.posts} replies</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
