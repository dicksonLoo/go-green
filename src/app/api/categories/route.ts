import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSessionFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = getSessionFromRequest(req)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const categories = await prisma.category.findMany({
    where: { userId: session.userId },
    orderBy: [{ isDefault: 'desc' }, { name: 'asc' }],
  })

  return NextResponse.json(categories)
}

export async function POST(req: NextRequest) {
  const session = getSessionFromRequest(req)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { name, type, color, icon } = await req.json()
  if (!name || !type || !color) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const category = await prisma.category.create({
    data: { userId: session.userId, name, type, color, icon: icon || null, isDefault: false },
  })

  return NextResponse.json(category, { status: 201 })
}
