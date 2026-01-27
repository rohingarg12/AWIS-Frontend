import { create } from 'zustand'
import { StudentApplicant, TouristApplicant } from '@/types'

interface ApplicantState {
  studentApplicants: StudentApplicant[]
  touristApplicants: TouristApplicant[]
  setStudentApplicants: (applicants: StudentApplicant[]) => void
  setTouristApplicants: (applicants: TouristApplicant[]) => void
  addStudentApplicant: (applicant: StudentApplicant) => void
  addTouristApplicant: (applicant: TouristApplicant) => void
  updateStudentApplicant: (id: string, data: Partial<StudentApplicant>) => void
  updateTouristApplicant: (id: string, data: Partial<TouristApplicant>) => void
}

export const useApplicantStore = create<ApplicantState>((set) => ({
  studentApplicants: [],
  touristApplicants: [],
  setStudentApplicants: (applicants) => set({ studentApplicants: applicants }),
  setTouristApplicants: (applicants) => set({ touristApplicants: applicants }),
  addStudentApplicant: (applicant) => set((state) => ({
    studentApplicants: [...state.studentApplicants, applicant]
  })),
  addTouristApplicant: (applicant) => set((state) => ({
    touristApplicants: [...state.touristApplicants, applicant]
  })),
  updateStudentApplicant: (id, data) => set((state) => ({
    studentApplicants: state.studentApplicants.map(a => a.id === id ? { ...a, ...data } : a)
  })),
  updateTouristApplicant: (id, data) => set((state) => ({
    touristApplicants: state.touristApplicants.map(a => a.id === id ? { ...a, ...data } : a)
  })),
}))
