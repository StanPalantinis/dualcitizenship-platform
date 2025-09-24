import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()

const commentSchema = z.object({
  content: z.string().min(1).max(1000)
})

// POST - Add comment to article
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const articleId = params.id
    const body = await request.json()
    const { content } = commentSchema.parse(body)

    // Check if article exists
    const article = await prisma.newsArticle.findUnique({
      where: { id: articleId }
    })

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 })
    }

    const comment = await prisma.newsComment.create({
      data: {
        content,
        articleId,
        userId: session.user.id
      },
      include: {
        user: {
          select: {
            username: true,
            role: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      comment
    }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid comment data' },
        { status: 400 }
      )
    }

    console.error('Error creating comment:', error)
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    )
  }
}
