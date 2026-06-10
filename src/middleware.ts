import { NextResponse, type NextRequest } from 'next/server'
import { getToken } from '@auth/core/jwt'
import { normalizeRole } from '@/lib/api-auth'

const LOGIN_PATH = '/login'

export default async function middleware(req: NextRequest) {
  const pathname = new URL(req.url).pathname

  // Bypass auth for health check and auth routes
  if (pathname.startsWith('/_next') || pathname.startsWith('/api/auth') || pathname.startsWith('/api/health')) {
    return NextResponse.next()
  }

  let token: Record<string, unknown> | null = null
  try {
    token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET as string,
      secureCookie: true,
    })
  } catch {
    token = null
  }

  const role = normalizeRole((token?.role as string | undefined) ?? undefined)
  const userId = token?.id || token?.sub
  const isAuthenticated = Boolean(userId && token?.email)

  if (pathname.startsWith('/dashboard')) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL(LOGIN_PATH, req.url))
    }

    if (pathname.startsWith('/dashboard/client') && role !== 'CLIENT') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
    if (pathname.startsWith('/dashboard/dokter') && role !== 'DOKTER') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
    if (pathname.startsWith('/dashboard/admin') && role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
    if (pathname.startsWith('/dashboard/staff') && role !== 'STAFF') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
  }

  if (pathname === LOGIN_PATH && isAuthenticated) {
    const dest = role === 'ADMIN' ? '/dashboard/admin' : role === 'DOKTER' ? '/dashboard/dokter' : role === 'STAFF' ? '/dashboard/staff' : '/dashboard/client'
    return NextResponse.redirect(new URL(dest, req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
}
