import path from 'node:path'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // a stray lockfile lives in the parent folder; pin the root to this repo
  turbopack: { root: path.join(__dirname) }
}

export default nextConfig
