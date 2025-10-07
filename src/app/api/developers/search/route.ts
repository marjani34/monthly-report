import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')

    if (!query || query.trim() === '') {
      return NextResponse.json([])
    }

    const developers = await prisma.developer.findMany({
      where: {
        OR: [
          {
            name: {
              contains: query,
              mode: 'insensitive'
            }
          },
          {
            email: {
              contains: query,
              mode: 'insensitive'
            }
          },
          {
            position: {
              contains: query,
              mode: 'insensitive'
            }
          },
          {
            department: {
              contains: query,
              mode: 'insensitive'
            }
          }
        ]
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(developers)
  } catch (error) {
    console.error('Error searching developers:', error)
    return NextResponse.json(
      { error: 'Failed to search developers' },
      { status: 500 }
    )
  }
}
