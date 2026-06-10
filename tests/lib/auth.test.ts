import { beforeEach, describe, expect, it, vi } from 'vitest'

const mockFindUnique = vi.fn()
const mockCompare = vi.fn()
let capturedAuthorize: ((credentials: { email?: string; password?: string }) => Promise<any | null>) | undefined

vi.mock('@prisma/client', () => ({
  PrismaClient: vi.fn(),
}))

vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: {
      findUnique: mockFindUnique,
    },
  },
}))

vi.mock('bcryptjs', () => ({
  compare: mockCompare,
}))

vi.mock('next-auth', () => {
  return {
    default: (config: any) => {
      const provider = config.providers?.[0]
      capturedAuthorize = provider?.options?.authorize ?? provider?.authorize
      return {
        handlers: {},
        auth: vi.fn(),
        signIn: vi.fn(),
        signOut: vi.fn(),
      }
    },
  }
})

beforeEach(() => {
  vi.clearAllMocks()
  capturedAuthorize = undefined
  process.env.NEXTAUTH_SECRET = 'test-secret'
})

describe('auth login', () => {
  it('authorizes valid credentials for all roles', async () => {
    await vi.resetModules()
    await import('@/auth')

    expect(capturedAuthorize).toBeDefined()

    const roles = ['ADMIN', 'DOKTER', 'STAFF', 'CLIENT'] as const

    for (const role of roles) {
      mockFindUnique.mockResolvedValueOnce({
        id: `${role.toLowerCase()}-id`,
        name: `User ${role}`,
        email: 'user@example.com',
        password: 'hashed-password',
        role,
        avatar: null,
      })
      mockCompare.mockResolvedValueOnce(true)

      const result = await capturedAuthorize!({
        email: 'user@example.com',
        password: 'password123',
      })

      expect(result).toEqual({
        id: `${role.toLowerCase()}-id`,
        name: `User ${role}`,
        email: 'user@example.com',
        role,
        avatar: null,
      })
    }
  })

  it('returns null when credentials are missing', async () => {
    await vi.resetModules()
    await import('@/auth')

    expect(capturedAuthorize).toBeDefined()
    expect(await capturedAuthorize!({})).toBeNull()
  })

  it('returns null when password comparison fails', async () => {
    await vi.resetModules()
    await import('@/auth')

    mockFindUnique.mockResolvedValue({
      id: 'client-id',
      name: 'User CLIENT',
      email: 'user@example.com',
      password: 'hashed-password',
      role: 'CLIENT',
      avatar: null,
    })
    mockCompare.mockResolvedValue(false)

    expect(await capturedAuthorize!({
      email: 'user@example.com',
      password: 'wrong-password',
    })).toBeNull()
  })
})
