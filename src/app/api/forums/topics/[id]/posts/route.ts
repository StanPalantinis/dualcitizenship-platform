import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()

const createPostSchema = z.object({
  content: z.string().min(1).max(5000),
})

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

    const topicId = params.id
    const body = await request.json()
    const { content } = createPostSchema.parse(body)

    // Verify topic exists and is not locked
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
      select: { isLocked: true, id: true }
    })

    if (!topic) {
      return NextResponse.json({ error: 'Topic not found' }, { status: 404 })
    }

    if (topic.isLocked) {
      return NextResponse.json({ error: 'This topic is locked' }, { status: 403 })
    }

    // Create the post
    const post = await prisma.post.create({
      data: {
        content,
        topicId,
        authorId: session.user.id,
      },
      include: {
        author: {
          select: {
            username: true,
            role: true,
          },
        },
      },
    })

    return NextResponse.json({ 
      success: true,
      post 
    }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid post content' },
        { status: 400 }
      )
    }

    console.error('Error creating post:', error)
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    )
  }
}
