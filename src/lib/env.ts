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

  // During build (npm run build) Next.js evaluates server modules — skip
  // strict environment validation during the build step so CI/build systems
  // that provide envs at runtime don't fail the compile.
  if (process.env.npm_lifecycle_event === 'build') {
    return
  }

  const missingVars = requiredEnvVars.filter((envVar) => !process.env[envVar])

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables:\n${missingVars.map((v) => `  - ${v}`).join('\n')}\n\nPlease copy .env.example to .env and fill in the values.`,
    )
  }
}
