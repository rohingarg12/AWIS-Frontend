import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Input from '@/components/common/Input'
import Select from '@/components/common/Select'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

const taskSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  description: z.string().min(10, 'Description is required'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  dueDate: z.string(),
  assignedTo: z.string().min(1, 'Assignee is required'),
})

type TaskFormData = z.infer<typeof taskSchema>

interface TaskFormProps {
  onClose: () => void
}

export default function TaskForm({ onClose }: TaskFormProps) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema)
  })

  const onSubmit = async (data: TaskFormData) => {
    try {
      toast.success('Task created successfully!')
      onClose()
    } catch (error) {
      toast.error('Failed to create task')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Title" error={errors.title?.message} {...register('title')} />
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          className="input-field min-h-[100px]"
          {...register('description')}
        />
        {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
      </div>
      <Select
        label="Priority"
        options={[
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
          { value: 'urgent', label: 'Urgent' },
        ]}
        error={errors.priority?.message}
        {...register('priority')}
      />
      <Input label="Due Date" type="date" error={errors.dueDate?.message} {...register('dueDate')} />
      <Select
        label="Assign To"
        options={[
          { value: '', label: 'Select consultant' },
          { value: 'c1', label: 'Consultant One' },
        ]}
        error={errors.assignedTo?.message}
        {...register('assignedTo')}
      />
      <div className="flex gap-4">
        <Button type="submit" isLoading={isSubmitting}>Create Task</Button>
        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
      </div>
    </form>
  )
}
