import { NextResponse, type NextRequest } from 'next/server'
import { isCli } from '@/lib/ua'

// `curl -L toanbku.com` gets a coloured text version instead of HTML.
export function proxy(request: NextRequest) {
  if (isCli(request.headers.get('user-agent'))) {
    return NextResponse.rewrite(new URL('/cli', request.url))
  }
}

export const config = { matcher: '/' }
