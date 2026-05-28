import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSessionFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = getSessionFromRequest(req)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = req.nextUrl
  const type = searchParams.get('type')
  const categoryId = searchParams.get('categoryId')
  const search = searchParams.get('search')

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: session.userId,
      ...(type && type !== 'all' ? { type } : {}),
      ...(categoryId && categoryId !== 'all' ? { categoryId } : {}),
      ...(search ? { description: { contains: search, mode: 'insensitive' } } : {}),
    },
    include: { category: true },
    orderBy: { date: 'desc' },
  })

  return NextResponse.json(
    transactions.map((t: typeof transactions[number]) => ({ ...t, amount: t.amount.toNumber() }))
  )
}

export async function POST(req: NextRequest) {
  const session = getSessionFromRequest(req)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { type, amount, categoryId, description, date } = body

  if (!type || !amount || !description || !date) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }
  if (Number(amount) <= 0) {
    return NextResponse.json({ error: 'Amount must be positive' }, { status: 400 })
  }

  const transaction = await prisma.transaction.create({
    data: {
      userId: session.userId,
      type,
      amount,
      categoryId: categoryId || null,
      description,
      date: new Date(date),
    },
    include: { category: true },
  })

  return NextResponse.json({ ...transaction, amount: transaction.amount.toNumber() }, { status: 201 })
}
