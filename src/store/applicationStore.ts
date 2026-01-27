import { create } from 'zustand'
import { Application } from '@/types'

interface ApplicationState {
  applications: Application[]
  setApplications: (applications: Application[]) => void
  addApplication: (application: Application) => void
  updateApplication: (id: string, data: Partial<Application>) => void
}

export const useApplicationStore = create<ApplicationState>((set) => ({
  applications: [],
  setApplications: (applications) => set({ applications }),
  addApplication: (application) => set((state) => ({
    applications: [...state.applications, application]
  })),
  updateApplication: (id, data) => set((state) => ({
    applications: state.applications.map(a => a.id === id ? { ...a, ...data } : a)
  })),
}))
