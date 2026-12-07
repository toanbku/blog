import { NextResponse, type NextRequest } from 'next/server'

// `curl -L toanbku.com` gets a coloured text version instead of HTML.
const CLI = /^(curl|wget|httpie|xh|fetch|libfetch|powershell)\b/i

export function proxy(request: NextRequest) {
  if (CLI.test(request.headers.get('user-agent') ?? '')) {
    return NextResponse.rewrite(new URL('/cli', request.url))
  }
}

export const config = { matcher: '/' }
