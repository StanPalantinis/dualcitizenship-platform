'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Newspaper,
  Calendar,
  User,
  Heart,
  MessageSquare,
  ExternalLink
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface NewsArticle {
  id: string
  title: string
  content: string
  excerpt?: string
  imageUrl?: string
  source?: string
  sourceUrl?: string
  createdAt: string
  author: {
    username: string
    role: string
  }
  _count: {
    likes: number
    comments: number
  }
}

export default function NewsPage() {
  const { data: session } = useSession()
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/news')
      if (response.ok) {
        const data = await response.json()
        setArticles(data.articles)
      } else {
        setError('Failed to load news articles')
      }
    } catch (error) {
      setError('An error occurred while loading news')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        <div className="max-w-6xl mx-auto py-12 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading news...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <Navigation />
      
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Dual Citizenship News
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Latest updates on dual citizenship advocacy and OCI developments
              </p>
            </div>
            {session?.user && (
              <div className="text-sm text-gray-500">
                Admin can post news articles through the admin panel
              </div>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <Alert className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* News Articles */}
        <div className="space-y-8">
          {articles.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Newspaper className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No news articles yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Check back soon for the latest updates on dual citizenship advocacy.
                </p>
              </CardContent>
            </Card>
          ) : (
            articles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-3 text-orange-800 dark:text-orange-200">
                        {article.title}
                      </CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {article.author.username}
                          {article.author.role === 'ADMIN' && (
                            <Badge variant="secondary" className="ml-2">Admin</Badge>
                          )}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}
                        </div>
                        {article.source && (
                          <div className="flex items-center">
                            <ExternalLink className="h-4 w-4 mr-1" />
                            {article.source}
                          </div>
                        )}
                      </div>
                    </div>
                    {article.imageUrl && (
                      <img 
                        src={article.imageUrl} 
                        alt={article.title}
                        className="w-24 h-24 object-cover rounded-lg ml-4"
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none mb-6">
                    {article.excerpt || article.content.substring(0, 300) + '...'}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-gray-500">
                        <Heart className="h-4 w-4 mr-1" />
                        {article._count.likes} reactions
                      </div>
                      <div className="flex items-center text-gray-500">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        {article._count.comments} comments
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {article.sourceUrl && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-1" />
                            Source
                          </a>
                        </Button>
                      )}
                      <Link href={`/news/${article.id}`}>
                        <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                          Read More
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
