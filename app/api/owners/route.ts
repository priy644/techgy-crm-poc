import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const ownerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().min(1, 'Phone number is required'),
})

export async function GET() {
  try {
    const owners = await prisma.owner.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(owners)
  } catch (error) {
    console.error('GET /api/owners error:', error)
    return NextResponse.json({ error: 'Failed to fetch owners' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = ownerSchema.parse(body)

    const owner = await prisma.owner.create({
      data: validated,
    })

    return NextResponse.json(owner, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    console.error('POST /api/owners error:', error)
    return NextResponse.json({ error: 'Failed to create owner' }, { status: 500 })
  }
}
