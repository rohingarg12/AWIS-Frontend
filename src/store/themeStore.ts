import { create } from 'zustand'

interface ThemeState {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

const getStoredTheme = (): 'light' | 'dark' => {
  try {
    const stored = localStorage.getItem('theme-storage')
    return stored === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const saveTheme = (theme: 'light' | 'dark') => {
  localStorage.setItem('theme-storage', theme)
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: getStoredTheme(),
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light'
    saveTheme(newTheme)
    return { theme: newTheme }
  }),
  setTheme: (theme) => {
    saveTheme(theme)
    set({ theme })
  },
}))
