import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/dev',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth-storage')
  if (token) {
    try {
      const { state } = JSON.parse(token)
      if (state?.token) {
        config.headers.Authorization = `Bearer ${state.token}`
      }
    } catch (error) {
      console.error('Error parsing auth token:', error)
    }
  }
  return config
})

// Auth (5 endpoints)
export const signup = async (data: { email: string; password: string; name: string; phone: string }) => {
  return api.post('/auth/signup', data)
}

export const verify2FA = async (email: string, code: string) => {
  return api.post('/auth/verify-2fa', { email, code })
}

export const login = async (email: string, password: string) => {
  return api.post('/auth/login', { email, password })
}

export const logout = async () => {
  return api.post('/auth/logout')
}

export const refreshSession = async (refreshToken: string) => {
  return api.post('/auth/refresh-session', { refreshToken })
}

// Roles (3 endpoints)
export const getRoles = async () => {
  return api.get('/roles')
}

export const assignRole = async (userId: string, role: string) => {
  return api.post('/roles/assign', { userId, role })
}

export const updateRole = async (userId: string, role: string) => {
  return api.post('/roles/update', { userId, role })
}

// Subscriptions (3 endpoints)
export const getSubscriptionPlans = async () => {
  return api.get('/subscriptions/plans')
}

export const subscribe = async (userId: string, planId: string) => {
  return api.post('/subscriptions/subscribe', { userId, planId })
}

export const getSubscriptionStatus = async (userId: string) => {
  return api.get('/subscriptions/status', { params: { userId } })
}

// Student Clients (5 endpoints)
export const createStudentApplicant = async (data: any) => {
  return api.post('/clients/student', data)
}

export const getStudentApplicant = async (id: string) => {
  return api.get(`/clients/student/${id}`)
}

export const getStudentApplicants = async (params?: any) => {
  return api.get('/clients/student', { params })
}

export const updateStudentApplicant = async (id: string, data: any) => {
  return api.put(`/clients/student/${id}`, data)
}

export const deleteStudentApplicant = async (id: string) => {
  return api.delete(`/clients/student/${id}`)
}

// Client Search (1 endpoint)
export const searchClients = async (query: string) => {
  return api.get('/clients/search', { params: { q: query } })
}

// Client Notes (3 endpoints)
export const createClientNote = async (clientId: string, data: { content: string; type: string; createdById: string }) => {
  return api.post(`/clients/${clientId}/notes`, data)
}

export const getClientNotes = async (clientId: string) => {
  return api.get(`/clients/${clientId}/notes`)
}

export const deleteClientNote = async (noteId: string) => {
  return api.delete(`/clients/notes/${noteId}`)
}

// Applications (4 endpoints)
export const createApplication = async (data: any) => {
  return api.post('/applications', data)
}

export const getApplication = async (id: string) => {
  return api.get(`/applications/${id}`)
}

export const getApplications = async (params?: any) => {
  return api.get('/applications', { params })
}

export const updateApplicationStatus = async (id: string, status: string) => {
  return api.patch(`/applications/${id}/status`, { status })
}

// Visa Applications (5 endpoints)
export const createVisaApplication = async (data: any) => {
  return api.post('/visa/applications', data)
}

export const getVisaApplication = async (id: string) => {
  return api.get(`/visa/applications/${id}`)
}

export const getVisaApplications = async (params?: any) => {
  return api.get('/visa/applications', { params })
}

export const updateVisaApplicationStatus = async (id: string, status: string) => {
  return api.patch(`/visa/applications/${id}/status`, { status })
}

export const deleteVisaApplication = async (id: string) => {
  return api.delete(`/visa/applications/${id}`)
}

// Tasks (2 endpoints)
export const createTask = async (data: any) => {
  return api.post('/tasks', data)
}

export const getTasks = async (params?: any) => {
  return api.get('/tasks', { params })
}

// Documents (1 endpoint)
export const uploadDocument = async (data: { filename: string; applicantId: string; docType: string; fileContent: string }) => {
  return api.post('/documents/upload', data)
}

// Universities (2 endpoints)
export const createUniversity = async (data: any) => {
  return api.post('/universities', data)
}

export const getUniversities = async (params?: any) => {
  return api.get('/universities', { params })
}

// Analytics (2 endpoints)
export const getVisaTypesAnalytics = async () => {
  return api.get('/analytics/visa-types')
}

export const getApplicationStatusAnalytics = async () => {
  return api.get('/analytics/application-status')
}

// AI (4 endpoints)
export const sendAIMessage = async (message: string, context?: any) => {
  return api.post('/ai/chat', { message, context })
}

export const getUniversityRecommendations = async (applicantId: string) => {
  return api.post('/ai/recommend-university', { applicantId })
}

export const getAILogs = async (params?: any) => {
  return api.get('/ai/logs', { params })
}

export const exportAILogs = async (data: any) => {
  return api.post('/ai/logs/export', data)
}

// Consultants (4 endpoints)
export const getConsultants = async () => {
  return api.get('/consultants')
}

export const getConsultant = async (id: string) => {
  return api.get(`/consultants/${id}`)
}

export const inviteConsultant = async (data: any) => {
  return api.post('/consultants/invite', data)
}

export const deleteConsultant = async (id: string) => {
  return api.delete(`/consultants/${id}`)
}

// Bulk Upload (2 endpoints)
export const bulkUploadApplicants = async (data: any) => {
  return api.post('/bulk/applicants/upload', data)
}

export const bulkUploadUniversities = async (data: any) => {
  return api.post('/bulk/universities/upload', data)
}

// Settings (4 endpoints)
export const getSettings = async () => {
  return api.get('/settings')
}

export const updateSettings = async (data: any) => {
  return api.put('/settings', data)
}

export const getEmailTemplates = async () => {
  return api.get('/settings/email-templates')
}

export const updateEmailTemplate = async (id: string, data: any) => {
  return api.put(`/settings/email-templates/${id}`, data)
}

// Notifications (1 endpoint)
export const sendEmailNotification = async (data: any) => {
  return api.post('/notify/email', data)
}

// Payments (1 endpoint)
export const createPaymentSession = async (data: any) => {
  return api.post('/payment/create-session', data)
}

// System (2 endpoints)
export const healthCheck = async () => {
  return api.get('/health-check')
}

export const getHealth = async () => {
  return api.get('/health')
}

// Admin (4 endpoints)
export const getAdminUsers = async () => {
  return api.get('/admin/users')
}

export const createAdminUser = async (data: any) => {
  return api.post('/admin/users', data)
}

export const getAdminApplicants = async () => {
  return api.get('/admin/applicants')
}

export const createAdminApplicant = async (data: any) => {
  return api.post('/admin/applicants', data)
}

export default api
