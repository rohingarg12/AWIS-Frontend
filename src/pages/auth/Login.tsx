import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import api from '@/services/api'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginForm = z.infer<typeof loginSchema>

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginForm) => {
    try {
      const response = await api.post('/auth/login', {
        email: data.email,
        password: data.password
      })
      
      if (response.data.success) {
        const { accessToken, idToken } = response.data.data
        // Create user object from token or API response
        const user = {
          id: 'user-id', // This would come from decoded token
          email: data.email,
          name: 'User Name', // This would come from API
          role: 'admin' as const,
          organizationId: 'org1'
        }
        login(user, accessToken)
        toast.success('Login successful!')
        navigate('/dashboard')
      } else {
        throw new Error(response.data.error || 'Login failed')
      }
    } catch (error: any) {
      const message = error.response?.data?.error || error.message || 'Login failed. Please try again.'
      toast.error(message)
    }
  }

  return (
    <div className="card p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Login to AWIS CRM</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded" />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-primary-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Login
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Don't have an account?{' '}
        <Link to="/signup" className="text-primary-600 hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </div>
  )
}
