import { create } from 'zustand'
import { User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const getStoredAuth = () => {
  try {
    const stored = localStorage.getItem('auth-storage')
    return stored ? JSON.parse(stored) : { user: null, token: null, isAuthenticated: false }
  } catch {
    return { user: null, token: null, isAuthenticated: false }
  }
}

const saveAuth = (state: Pick<AuthState, 'user' | 'token' | 'isAuthenticated'>) => {
  localStorage.setItem('auth-storage', JSON.stringify(state))
}

export const useAuthStore = create<AuthState>((set) => ({
  ...getStoredAuth(),
  login: (user, token) => {
    const newState = { user, token, isAuthenticated: true }
    set(newState)
    saveAuth(newState)
  },
  logout: () => {
    const newState = { user: null, token: null, isAuthenticated: false }
    set(newState)
    saveAuth(newState)
  },
  updateUser: (userData) => set((state) => {
    const newUser = state.user ? { ...state.user, ...userData } : null
    const newState = { user: newUser, token: state.token, isAuthenticated: state.isAuthenticated }
    saveAuth(newState)
    return { user: newUser }
  }),
}))
