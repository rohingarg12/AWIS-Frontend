import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import Card from '@/components/common/Card'
import Input from '@/components/common/Input'
import Select from '@/components/common/Select'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

const applicationSchema = z.object({
  applicantId: z.string().min(1, 'Applicant is required'),
  universityId: z.string().min(1, 'University is required'),
  program: z.string().min(2, 'Program is required'),
  deadline: z.string(),
  notes: z.string().optional(),
})

type ApplicationForm = z.infer<typeof applicationSchema>

export default function ApplicationCreate() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ApplicationForm>({
    resolver: zodResolver(applicationSchema)
  })

  const onSubmit = async (data: ApplicationForm) => {
    try {
      toast.success('Application created successfully!')
      navigate('/applications')
    } catch (error) {
      toast.error('Failed to create application')
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">New Application</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Create a new university application</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card title="Application Details">
          <div className="space-y-4">
            <Select
              label="Applicant"
              options={[
                { value: '', label: 'Select applicant' },
                { value: '1', label: 'John Doe' },
              ]}
              error={errors.applicantId?.message}
              {...register('applicantId')}
            />
            <Select
              label="University"
              options={[
                { value: '', label: 'Select university' },
                { value: 'u1', label: 'University of Toronto' },
              ]}
              error={errors.universityId?.message}
              {...register('universityId')}
            />
            <Input
              label="Program"
              placeholder="e.g., MSc Computer Science"
              error={errors.program?.message}
              {...register('program')}
            />
            <Input
              label="Application Deadline"
              type="date"
              error={errors.deadline?.message}
              {...register('deadline')}
            />
            <div>
              <label className="block text-sm font-medium mb-1">Notes</label>
              <textarea
                className="input-field min-h-[100px]"
                placeholder="Add any notes..."
                {...register('notes')}
              />
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <Button type="submit" isLoading={isSubmitting}>Create Application</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/applications')}>
              Cancel
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
