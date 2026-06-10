/**
 * Validates required environment variables at startup.
 * Throws an error with a clear message if any are missing.
 */
export function validateEnv(): void {
  const requiredEnvVars = [
    'DATABASE_URL',
    'NEXTAUTH_SECRET',
    'NEXTAUTH_URL',
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'SMTP_FROM',
  ]

  // Skip strict validation during build time. This can be triggered either
  // by `npm run build` (npm_lifecycle_event) or by an explicit build flag
  // `NEXT_BUILD_SKIP_VALIDATION` set in the builder environment.
  if (process.env.npm_lifecycle_event === 'build' || process.env.NEXT_BUILD_SKIP_VALIDATION === '1') {
    return
  }

  const missingVars = requiredEnvVars.filter((envVar) => !process.env[envVar])

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables:\n${missingVars.map((v) => `  - ${v}`).join('\n')}\n\nPlease copy .env.example to .env and fill in the values.`,
    )
  }
}
