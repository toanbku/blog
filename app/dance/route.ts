import { runsToAnsi } from '@/lib/ansi'
import { FPS, danceFrames } from '@/lib/dance'
import { isCli } from '@/lib/ua'

// `curl -L toanbku.com/dance` streams the ASCII dance straight into your terminal.
// Browsers get sent to the in-page version.

export const maxDuration = 60

const LOOPS = 3

export function GET(request: Request) {
  if (!isCli(request.headers.get('user-agent'))) {
    return Response.redirect(new URL('/#dance', request.url), 307)
  }

  const frames = danceFrames().map((f) => f.map((row) => runsToAnsi(row) + '\x1b[K').join('\n'))
  const enc = new TextEncoder()
  let timer: ReturnType<typeof setInterval> | undefined
  let i = 0

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      // hide the cursor, clear the screen
      controller.enqueue(enc.encode('\x1b[?25l\x1b[2J'))
      timer = setInterval(() => {
        if (i >= frames.length * LOOPS) {
          clearInterval(timer)
          controller.enqueue(enc.encode('\x1b[?25h\n\n  toanbku.com · thanks for watching\n\n'))
          controller.close()
          return
        }
        controller.enqueue(enc.encode('\x1b[H' + frames[i % frames.length]))
        i++
      }, 1000 / FPS)
    },
    cancel() {
      clearInterval(timer)
    }
  })

  return new Response(stream, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      'x-accel-buffering': 'no'
    }
  })
}
