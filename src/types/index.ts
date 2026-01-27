export type UserRole = 'admin' | 'consultant' | 'manager'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  organizationId: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

export type VisaType = 'student' | 'tourist'
export type ApplicationStatus = 'draft' | 'submitted' | 'in_review' | 'accepted' | 'rejected' | 'waitlisted'
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'overdue'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface StudentApplicant {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  nationality: string
  passportNumber: string
  education: Education[]
  testScores: TestScore[]
  workExperience: WorkExperience[]
  preferredCountries: string[]
  degreePreferences: string[]
  createdAt: string
  updatedAt: string
  consultantId: string
}

export interface TouristApplicant {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  nationality: string
  passportNumber: string
  destinationCountry: string
  travelDates: { from: string; to: string }
  purpose: string
  createdAt: string
  updatedAt: string
  consultantId: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa: number
  country: string
}

export interface TestScore {
  id: string
  testType: 'IELTS' | 'TOEFL' | 'GRE' | 'GMAT' | 'SAT' | 'ACT'
  score: string
  date: string
}

export interface WorkExperience {
  id: string
  company: string
  position: string
  startDate: string
  endDate?: string
  description: string
}

export interface Application {
  id: string
  applicantId: string
  applicantName: string
  universityId: string
  universityName: string
  program: string
  status: ApplicationStatus
  submittedDate?: string
  deadline: string
  documents: Document[]
  notes: string
  createdAt: string
  updatedAt: string
}

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  assignedTo: string
  assignedToName: string
  applicationId?: string
  applicantId?: string
  createdAt: string
  updatedAt: string
}

export interface University {
  id: string
  name: string
  country: string
  city: string
  ranking: number
  programs: Program[]
  website: string
  logo?: string
}

export interface Program {
  id: string
  name: string
  degree: string
  duration: string
  tuitionFee: number
  requirements: string[]
}

export interface Document {
  id: string
  name: string
  type: string
  size: number
  uploadedAt: string
  uploadedBy: string
  url: string
  applicantId?: string
  applicationId?: string
}

export interface Notification {
  id: string
  type: 'task' | 'application' | 'payment' | 'ai' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
  link?: string
}

export interface Subscription {
  id: string
  plan: 'free' | 'starter' | 'professional' | 'enterprise'
  status: 'active' | 'cancelled' | 'expired'
  startDate: string
  endDate: string
  features: {
    maxApplicants: number
    maxConsultants: number
    aiQueries: number
    storage: number
  }
  usage: {
    applicants: number
    consultants: number
    aiQueries: number
    storage: number
  }
}

export interface AIMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface AIConversation {
  id: string
  title: string
  messages: AIMessage[]
  createdAt: string
  updatedAt: string
}

export interface UniversityMatch {
  university: University
  matchScore: number
  admissionProbability: number
  reasons: string[]
}
