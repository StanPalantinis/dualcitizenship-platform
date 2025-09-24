import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()

const updateProfileSchema = z.object({
  username: z.string().min(1).max(100).optional(),
})

const updatePrivacySchema = z.object({
  profileVisibility: z.enum(['everyone', 'members', 'private']).optional(),
  showEmail: z.boolean().optional(),
  showActivity: z.boolean().optional(),
})

const updateNotificationSchema = z.object({
  emailNotifications: z.boolean().optional(),
  forumReplies: z.boolean().optional(),
  newTopics: z.boolean().optional(),
  donationUpdates: z.boolean().optional(),
})

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        _count: {
          select: {
            topics: true,
            donations: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json({
      profile: {
        id: user.id,
        name: user.username,
        email: user.email,
        bio: '', // No bio field in current schema
        role: user.role,
        verified: user.verified,
        createdAt: user.createdAt,
        _count: user._count,
      },
    })
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { type, data } = body

    let updateData: Record<string, unknown> = {}

    switch (type) {
      case 'profile':
        const profileData = updateProfileSchema.parse(data)
        updateData = profileData
        break
      case 'privacy':
        const privacyData = updatePrivacySchema.parse(data)
        // For now, we'll just log these settings since we don't have database fields
        console.log('Privacy settings updated:', privacyData)
        updateData = {} // Don't update anything in database yet
        break
      case 'notifications':
        const notificationData = updateNotificationSchema.parse(data)
        // For now, we'll just log these settings since we don't have database fields
        console.log('Notification settings updated:', notificationData)
        updateData = {} // Don't update anything in database yet
        break
      default:
        return NextResponse.json({ error: 'Invalid update type' }, { status: 400 })
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: updateData,
    })

    return NextResponse.json({
      success: true,
      user: {
        id: updatedUser.id,
        name: updatedUser.username,
        email: updatedUser.email,
        username: updatedUser.username,
      },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid data', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Error updating profile:', error)
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    )
  }
}
