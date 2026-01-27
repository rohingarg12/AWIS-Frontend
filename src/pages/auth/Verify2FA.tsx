import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

const verify2FASchema = z.object({
  code: z.string().length(6, 'Code must be 6 digits'),
})

type Verify2FAForm = z.infer<typeof verify2FASchema>

export default function Verify2FA() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Verify2FAForm>({
    resolver: zodResolver(verify2FASchema)
  })

  const onSubmit = async (data: Verify2FAForm) => {
    try {
      toast.success('Verification successful!')
      navigate('/login')
    } catch (error) {
      toast.error('Invalid code. Please try again.')
    }
  }

  return (
    <div className="card p-8">
      <h2 className="text-2xl font-bold mb-2 text-center">Verify Your Account</h2>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
        Enter the 6-digit code sent to your email
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Verification Code"
          placeholder="000000"
          maxLength={6}
          error={errors.code?.message}
          {...register('code')}
        />
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Verify
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Didn't receive the code?{' '}
        <button className="text-primary-600 hover:underline font-medium">
          Resend
        </button>
      </p>
    </div>
  )
}
