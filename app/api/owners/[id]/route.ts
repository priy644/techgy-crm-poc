import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const ownerSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  phone: z.string().min(1).optional(),
})

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const validated = ownerSchema.parse(body)

    const owner = await prisma.owner.update({
      where: { id: params.id },
      data: validated,
    })

    return NextResponse.json(owner)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    console.error(`PUT /api/owners/${params.id} error:`, error)
    return NextResponse.json({ error: 'Failed to update owner' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.owner.delete({
      where: { id: params.id },
    })
    return NextResponse.json({ message: 'Owner deleted successfully' })
  } catch (error) {
    console.error(`DELETE /api/owners/${params.id} error:`, error)
    return NextResponse.json({ error: 'Failed to delete owner' }, { status: 500 })
  }
}
