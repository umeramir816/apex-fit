import { betterAuth } from 'better-auth'
import { pool } from '@/lib/db'

function getRequestOrigin(request?: Request): string[] {
  if (!request) return []
  const origins: string[] = []

  const origin = request.headers.get('origin')
  if (origin) origins.push(origin)

  const forwardedHost = request.headers.get('x-forwarded-host')
  const host = forwardedHost ?? request.headers.get('host')
  const forwardedProto = request.headers.get('x-forwarded-proto')

  if (host) {
    const proto =
      forwardedProto ??
      (host.includes('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https')
    origins.push(`${proto}://${host}`)
  }

  return Array.from(new Set(origins))
}

export const auth = betterAuth({
  database: pool,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.V0_RUNTIME_URL ?? 'http://localhost:3000'),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  trustedOrigins: async (request) => {
    const dynamicOrigins = getRequestOrigin(request)

    const envOrigins = [
      process.env.BETTER_AUTH_URL,
      process.env.NEXT_PUBLIC_APP_URL,
      process.env.V0_RUNTIME_URL,
      process.env.V0_DEV_APP_URL,
      process.env.V0_BUILD_URL,
      process.env.V0_SANDBOX_URL,
      process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
      process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : undefined,
    ].filter((u): u is string => Boolean(u))

    const devOrigins =
      process.env.NODE_ENV === 'development'
        ? ['http://localhost:3000', 'http://127.0.0.1:3000']
        : []

    return Array.from(new Set([...devOrigins, ...envOrigins, ...dynamicOrigins]))
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  advanced: {
    defaultCookieAttributes:
      process.env.NODE_ENV === 'development'
        ? {
            sameSite: 'none' as const,
            secure: true,
          }
        : {
            sameSite: 'lax' as const,
            secure: true,
          },
  },
})