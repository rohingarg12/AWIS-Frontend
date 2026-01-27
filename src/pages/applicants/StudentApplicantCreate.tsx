import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import Card from '@/components/common/Card'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import Select from '@/components/common/Select'
import toast from 'react-hot-toast'
import { createStudentApplicant } from '@/services/api'

const studentSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Phone number is required'),
  dateOfBirth: z.string(),
  nationality: z.string().min(2, 'Nationality is required'),
  passportNumber: z.string().min(5, 'Passport number is required'),
})

type StudentForm = z.infer<typeof studentSchema>

export default function StudentApplicantCreate() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<StudentForm>({
    resolver: zodResolver(studentSchema)
  })

  const onSubmit = async (data: StudentForm) => {
    try {
      // Transform form data to match API expectations
      const apiData = {
        fullName: `${data.firstName} ${data.lastName}`,
        ownerId: 'current-user-id', // This should come from auth context
        dateOfBirth: data.dateOfBirth,
        nationality: data.nationality,
        contactEmail: data.email,
        contactPhone: data.phone,
        preferredStudyFields: [], // Add this to form if needed
        preferredCountries: [], // Add this to form if needed
        preferredDegreeLevel: 'MASTERS' // Add this to form if needed
      }
      
      const response = await createStudentApplicant(apiData)
      if (response.data.success) {
        toast.success('Student applicant created successfully!')
        navigate('/applicants/students')
      } else {
        throw new Error(response.data.error || 'Failed to create applicant')
      }
    } catch (error: any) {
      const message = error.response?.data?.error || error.message || 'Failed to create applicant'
      toast.error(message)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">New Student Applicant</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Add a new student visa applicant</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card title="Personal Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="First Name" error={errors.firstName?.message} {...register('firstName')} />
            <Input label="Last Name" error={errors.lastName?.message} {...register('lastName')} />
            <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
            <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
            <Input label="Date of Birth" type="date" error={errors.dateOfBirth?.message} {...register('dateOfBirth')} />
            <Input label="Nationality" error={errors.nationality?.message} {...register('nationality')} />
            <Input label="Passport Number" error={errors.passportNumber?.message} {...register('passportNumber')} />
          </div>
          <div className="flex gap-4 mt-6">
            <Button type="submit" isLoading={isSubmitting}>Create Applicant</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/applicants/students')}>
              Cancel
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
