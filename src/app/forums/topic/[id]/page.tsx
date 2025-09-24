'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  ArrowLeft, 
  MessageSquare, 
  User,
  Calendar,
  Reply,
  Pin,
  Lock
} from 'lucide-react'

interface Topic {
  id: string
  title: string
  description: string
  category: string
  createdAt: string
  isLocked: boolean
  isPinned: boolean
  author: {
    username: string
    role: string
  }
  posts: Post[]
  _count: {
    posts: number
  }
}

interface Post {
  id: string
  content: string
  createdAt: string
  author: {
    username: string
    role: string
  }
}

export default function TopicPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useParams()
  const topicId = params?.id as string

  const [topic, setTopic] = useState<Topic | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [replyContent, setReplyContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/signin')
      return
    }

    if (topicId) {
      fetchTopic()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, status, topicId])

  const fetchTopic = async () => {
    try {
      const response = await fetch(`/api/forums/topics/${topicId}`)
      if (response.ok) {
        const data = await response.json()
        setTopic(data.topic)
      } else {
        setError('Failed to load topic')
      }
    } catch (error) {
      setError('An error occurred while loading the topic')
    } finally {
      setLoading(false)
    }
  }

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!replyContent.trim()) return

    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/forums/topics/${topicId}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: replyContent.trim(),
        }),
      })

      if (response.ok) {
        setReplyContent('')
        fetchTopic() // Refresh topic to show new post
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to post reply')
      }
    } catch (error) {
      setError('An error occurred while posting your reply')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-6xl mx-auto py-12 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading topic...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  if (error && !topic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-6xl mx-auto py-12 px-4">
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-6xl mx-auto py-12 px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Topic Not Found</h1>
            <Link href="/forums">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Forums
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <Link href="/forums" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Forums
          </Link>
        </div>

        {/* Topic Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {topic.isPinned && <Pin className="h-4 w-4 text-yellow-600" />}
                  {topic.isLocked && <Lock className="h-4 w-4 text-red-600" />}
                  <Badge variant="secondary">{topic.category}</Badge>
                </div>
                <CardTitle className="text-2xl mb-2">{topic.title}</CardTitle>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 space-x-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span>{topic.author.username}</span>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {topic.author.role}
                    </Badge>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{new Date(topic.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    <span>{topic._count.posts} replies</span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          {topic.description && (
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {topic.description}
              </p>
            </CardContent>
          )}
        </Card>

        {/* Posts */}
        <div className="space-y-4 mb-6">
          {topic.posts?.map((post, index) => (
            <Card key={post.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 space-x-3">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span className="font-medium">{post.author.username}</span>
                      <Badge variant="outline" className="ml-2 text-xs">
                        {post.author.role}
                      </Badge>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <p className="whitespace-pre-wrap">{post.content}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Reply Form */}
        {!topic.isLocked && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Reply className="mr-2 h-5 w-5" />
                Post a Reply
              </CardTitle>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <form onSubmit={handleReplySubmit}>
                <Textarea
                  placeholder="Write your reply..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  rows={4}
                  className="mb-4"
                  disabled={isSubmitting}
                />
                <div className="flex justify-end">
                  <Button 
                    type="submit" 
                    disabled={isSubmitting || !replyContent.trim()}
                    className="min-w-[120px]"
                  >
                    {isSubmitting ? 'Posting...' : 'Post Reply'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {topic.isLocked && (
          <Alert>
            <Lock className="h-4 w-4" />
            <AlertDescription>
              This topic has been locked and no new replies can be posted.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  )
}
