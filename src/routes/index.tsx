import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import AuthLayout from '@/layouts/AuthLayout'
import MainLayout from '@/layouts/MainLayout'
import Login from '@/pages/auth/Login'
import Signup from '@/pages/auth/Signup'
import ForgotPassword from '@/pages/auth/ForgotPassword'
import ResetPassword from '@/pages/auth/ResetPassword'
import Verify2FA from '@/pages/auth/Verify2FA'
import Dashboard from '@/pages/dashboard/Dashboard'
import StudentApplicantsList from '@/pages/applicants/StudentApplicantsList'
import StudentApplicantCreate from '@/pages/applicants/StudentApplicantCreate'
import StudentApplicantProfile from '@/pages/applicants/StudentApplicantProfile'
import TouristApplicantsList from '@/pages/applicants/TouristApplicantsList'
import TouristApplicantCreate from '@/pages/applicants/TouristApplicantCreate'
import TouristApplicantProfile from '@/pages/applicants/TouristApplicantProfile'
import ApplicationsList from '@/pages/applications/ApplicationsList'
import ApplicationCreate from '@/pages/applications/ApplicationCreate'
import ApplicationDetail from '@/pages/applications/ApplicationDetail'
import TasksList from '@/pages/tasks/TasksList'
import UniversitiesList from '@/pages/universities/UniversitiesList'
import UniversityDetail from '@/pages/universities/UniversityDetail'
import AIAssistant from '@/pages/ai/AIAssistant'
import Documents from '@/pages/documents/Documents'
import Notifications from '@/pages/notifications/Notifications'
import Settings from '@/pages/settings/Settings'
import Billing from '@/pages/billing/Billing'
import Team from '@/pages/team/Team'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore()
  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      <Route element={<PublicRoute><AuthLayout /></PublicRoute>}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-2fa" element={<Verify2FA />} />
      </Route>

      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/applicants/students" element={<StudentApplicantsList />} />
        <Route path="/applicants/students/new" element={<StudentApplicantCreate />} />
        <Route path="/applicants/students/:id" element={<StudentApplicantProfile />} />
        
        <Route path="/applicants/tourists" element={<TouristApplicantsList />} />
        <Route path="/applicants/tourists/new" element={<TouristApplicantCreate />} />
        <Route path="/applicants/tourists/:id" element={<TouristApplicantProfile />} />
        
        <Route path="/applications" element={<ApplicationsList />} />
        <Route path="/applications/new" element={<ApplicationCreate />} />
        <Route path="/applications/:id" element={<ApplicationDetail />} />
        
        <Route path="/tasks" element={<TasksList />} />
        
        <Route path="/universities" element={<UniversitiesList />} />
        <Route path="/universities/:id" element={<UniversityDetail />} />
        
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/team" element={<Team />} />
      </Route>
    </Routes>
  )
}
