import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import Card from '@/components/common/Card'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

const touristSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Phone number is required'),
  dateOfBirth: z.string(),
  nationality: z.string().min(2, 'Nationality is required'),
  passportNumber: z.string().min(5, 'Passport number is required'),
  destinationCountry: z.string().min(2, 'Destination is required'),
  travelFrom: z.string(),
  travelTo: z.string(),
  purpose: z.string().min(5, 'Purpose is required'),
})

type TouristForm = z.infer<typeof touristSchema>

export default function TouristApplicantCreate() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<TouristForm>({
    resolver: zodResolver(touristSchema)
  })

  const onSubmit = async (data: TouristForm) => {
    try {
      toast.success('Tourist applicant created successfully!')
      navigate('/applicants/tourists')
    } catch (error) {
      toast.error('Failed to create applicant')
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">New Tourist Applicant</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Add a new tourist visa applicant</p>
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
            <Input label="Destination Country" error={errors.destinationCountry?.message} {...register('destinationCountry')} />
            <Input label="Travel From" type="date" error={errors.travelFrom?.message} {...register('travelFrom')} />
            <Input label="Travel To" type="date" error={errors.travelTo?.message} {...register('travelTo')} />
            <div className="md:col-span-2">
              <Input label="Purpose of Visit" error={errors.purpose?.message} {...register('purpose')} />
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <Button type="submit" isLoading={isSubmitting}>Create Applicant</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/applicants/tourists')}>
              Cancel
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
