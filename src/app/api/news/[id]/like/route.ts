import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()

const likeSchema = z.object({
  isLike: z.boolean() // true = like, false = dislike
})

// POST - Like or dislike an article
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
    const { isLike } = likeSchema.parse(body)

    // Check if article exists
    const article = await prisma.newsArticle.findUnique({
      where: { id: articleId }
    })

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 })
    }

    // Upsert the like/dislike
    const like = await prisma.newsArticleLike.upsert({
      where: {
        articleId_userId: {
          articleId,
          userId: session.user.id
        }
      },
      update: {
        isLike
      },
      create: {
        articleId,
        userId: session.user.id,
        isLike
      }
    })

    return NextResponse.json({
      success: true,
      like
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid like data' },
        { status: 400 }
      )
    }

    console.error('Error processing like:', error)
    return NextResponse.json(
      { error: 'Failed to process like' },
      { status: 500 }
    )
  }
}

// DELETE - Remove like/dislike
export async function DELETE(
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

    await prisma.newsArticleLike.deleteMany({
      where: {
        articleId,
        userId: session.user.id
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Like removed'
    })
  } catch (error) {
    console.error('Error removing like:', error)
    return NextResponse.json(
      { error: 'Failed to remove like' },
      { status: 500 }
    )
  }
}
