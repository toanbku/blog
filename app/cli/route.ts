import { cliText } from '@/lib/cli'

export const dynamic = 'force-static'

export function GET() {
  return new Response(cliText(), {
    headers: { 'content-type': 'text/plain; charset=utf-8' }
  })
}
