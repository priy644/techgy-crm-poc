import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { LEAD_STATUSES } from '@/lib/types'

const statusValues = LEAD_STATUSES.map(s => s.value) as [string, ...string[]]

const bulkUpdateSchema = z.object({
  ids: z.array(z.string()).min(1, 'At least one lead ID is required'),
  updates: z.object({
    leadSource: z.enum(['WEBSITE', 'REFERRAL', 'SOCIAL_MEDIA', 'EMAIL_CAMPAIGN', 'COLD_CALL', 'TRADE_SHOW', 'OTHER']).optional(),
    leadStatus: z.enum(statusValues).optional(),
    leadOwner: z.string().min(1).optional(),
  }).refine(data => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update"
  })
})

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = bulkUpdateSchema.parse(body)

    const result = await prisma.lead.updateMany({
      where: {
        id: { in: validated.ids }
      },
      data: validated.updates,
    })

    return NextResponse.json({
      message: `Successfully updated ${result.count} leads`,
      count: result.count
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    console.error('PATCH /api/leads/bulk error:', error)
    return NextResponse.json(
      { error: 'Failed to update leads in bulk' },
      { status: 500 }
    )
  }
}
