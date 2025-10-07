import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const developers = await prisma.developer.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(developers)
  } catch (error) {
    console.error('Error fetching developers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch developers' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, position, department, joinDate } = body

    const developer = await prisma.developer.create({
      data: {
        name,
        email,
        position,
        department,
        joinDate
      }
    })

    return NextResponse.json(developer, { status: 201 })
  } catch (error) {
    console.error('Error creating developer:', error)
    return NextResponse.json(
      { error: 'Failed to create developer' },
      { status: 500 }
    )
  }
}
