import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'
import { describe, it, expect, beforeEach } from 'vitest'

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('sets and removes a token', () => {
    const authStore = useAuthStore()
    expect(authStore.token).toBe(null)
    authStore.setToken('test-token')
    expect(authStore.token).toBe('test-token')
    authStore.setToken(null)
    expect(authStore.token).toBe(null)
  })

  it('sets a user', () => {
    const authStore = useAuthStore()
    expect(authStore.user).toBe(null)
    const testUser = { id: 1, name: 'Test User', email: 'test@test.com', role: 'cliente' }
    authStore.setUser(testUser)
    expect(authStore.user).toEqual(testUser)
  })
})
