import { SignJWT, jwtVerify } from 'jose'
import { NextRequest } from 'next/server'
import { cookies } from 'next/headers'

const secret = () => new TextEncoder().encode(process.env.JWT_SECRET!)

const COOKIE_NAME = 'go-green-token'

export interface SessionPayload {
  userId: string
  username: string
  [key: string]: unknown
}

export async function signJWT(payload: SessionPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret())
}

export async function verifyJWT(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret())
    return payload as unknown as SessionPayload
  } catch {
    return null
  }
}

export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return null
  return verifyJWT(token)
}

export function getSessionFromRequest(req: NextRequest): SessionPayload | null {
  const userId = req.headers.get('x-user-id')
  const username = req.headers.get('x-username')
  if (!userId || !username) return null
  return { userId, username }
}

export { COOKIE_NAME }
