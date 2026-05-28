import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/password'
import { signJWT, COOKIE_NAME } from '@/lib/auth'
import { DEFAULT_CATEGORIES } from '@/utils/defaults'

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json()

    if (!username || username.length < 3 || username.length > 30) {
      return NextResponse.json({ error: 'Username must be 3–30 characters' }, { status: 400 })
    }
    if (!password || password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
    }

    const existing = await prisma.user.findUnique({ where: { username } })
    if (existing) {
      return NextResponse.json({ error: 'Username already taken' }, { status: 409 })
    }

    const passwordHash = await hashPassword(password)
    const user = await prisma.user.create({
      data: {
        username,
        passwordHash,
        categories: {
          create: DEFAULT_CATEGORIES,
        },
      },
    })

    const token = await signJWT({ userId: user.id, username: user.username })
    const res = NextResponse.json({ id: user.id, username: user.username }, { status: 201 })
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })
    return res
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
