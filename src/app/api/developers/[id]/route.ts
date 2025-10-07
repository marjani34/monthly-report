import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const developer = await prisma.developer.findUnique({
      where: { id: params.id }
    })

    if (!developer) {
      return NextResponse.json(
        { error: 'Developer not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(developer)
  } catch (error) {
    console.error('Error fetching developer:', error)
    return NextResponse.json(
      { error: 'Failed to fetch developer' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, email, position, department, joinDate } = body

    const developer = await prisma.developer.update({
      where: { id: params.id },
      data: {
        name,
        email,
        position,
        department,
        joinDate
      }
    })

    return NextResponse.json(developer)
  } catch (error) {
    console.error('Error updating developer:', error)
    return NextResponse.json(
      { error: 'Failed to update developer' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.developer.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Developer deleted successfully' })
  } catch (error) {
    console.error('Error deleting developer:', error)
    return NextResponse.json(
      { error: 'Failed to delete developer' },
      { status: 500 }
    )
  }
}
