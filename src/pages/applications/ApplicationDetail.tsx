import { useParams } from 'react-router-dom'
import { Calendar, User, GraduationCap, FileText } from 'lucide-react'
import Card from '@/components/common/Card'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'
import Select from '@/components/common/Select'
import { mockApplications } from '@/data/mockData'

const steps = [
  { label: 'Draft', completed: true },
  { label: 'Documents', completed: true },
  { label: 'Submitted', completed: true },
  { label: 'In Review', completed: false },
  { label: 'Decision', completed: false },
]

export default function ApplicationDetail() {
  const { id } = useParams()
  const application = mockApplications[0]

  if (!application) return <div>Application not found</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{application.universityName}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{application.program}</p>
        </div>
        <Badge variant="info">{application.status}</Badge>
      </div>

      <Card title="Progress">
        <div className="flex items-center justify-between">
          {steps.map((step, idx) => (
            <div key={step.label} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step.completed ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  {idx + 1}
                </div>
                <span className="text-sm mt-2">{step.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step.completed ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Application Details">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Applicant</p>
                  <p className="font-medium">{application.applicantName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">University</p>
                  <p className="font-medium">{application.universityName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Program</p>
                  <p className="font-medium">{application.program}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Deadline</p>
                  <p className="font-medium">{new Date(application.deadline).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Notes">
            <p className="text-gray-600 dark:text-gray-400">{application.notes || 'No notes added'}</p>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Update Status">
            <Select
              options={[
                { value: 'draft', label: 'Draft' },
                { value: 'submitted', label: 'Submitted' },
                { value: 'in_review', label: 'In Review' },
                { value: 'accepted', label: 'Accepted' },
                { value: 'rejected', label: 'Rejected' },
              ]}
              defaultValue={application.status}
            />
            <Button className="w-full mt-4">Update Status</Button>
          </Card>

          <Card title="Documents">
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="font-medium">Transcript</p>
                <p className="text-sm text-green-600">Uploaded</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="font-medium">SOP</p>
                <p className="text-sm text-green-600">Uploaded</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="font-medium">LOR</p>
                <p className="text-sm text-yellow-600">Pending</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
