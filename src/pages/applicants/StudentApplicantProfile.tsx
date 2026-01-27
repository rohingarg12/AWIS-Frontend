import { useParams, Link } from 'react-router-dom'
import { Mail, Phone, Calendar, Globe, FileText, Edit } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'
import { mockStudentApplicants } from '@/data/mockData'

export default function StudentApplicantProfile() {
  const { id } = useParams()
  const applicant = mockStudentApplicants[0]

  if (!applicant) return <div>Applicant not found</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{applicant.firstName} {applicant.lastName}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Student Visa Applicant</p>
        </div>
        <Button>
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Personal Information">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="font-medium">{applicant.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="font-medium">{applicant.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Date of Birth</p>
                  <p className="font-medium">{applicant.dateOfBirth}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Nationality</p>
                  <p className="font-medium">{applicant.nationality}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Passport</p>
                  <p className="font-medium">{applicant.passportNumber}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Education">
            {applicant.education.map((edu) => (
              <div key={edu.id} className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                <h4 className="font-semibold">{edu.degree} in {edu.field}</h4>
                <p className="text-gray-600 dark:text-gray-400">{edu.institution}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {edu.startDate} - {edu.endDate} | GPA: {edu.gpa}
                </p>
              </div>
            ))}
          </Card>

          <Card title="Test Scores">
            <div className="grid grid-cols-2 gap-4">
              {applicant.testScores.map((test) => (
                <div key={test.id} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="font-semibold">{test.testType}</p>
                  <p className="text-2xl font-bold text-primary-600">{test.score}</p>
                  <p className="text-sm text-gray-500">{test.date}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Preferred Countries">
            <div className="flex flex-wrap gap-2">
              {applicant.preferredCountries.map((country) => (
                <Badge key={country}>{country}</Badge>
              ))}
            </div>
          </Card>

          <Card title="Degree Preferences">
            <div className="space-y-2">
              {applicant.degreePreferences.map((degree, idx) => (
                <div key={idx} className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                  {degree}
                </div>
              ))}
            </div>
          </Card>

          <Card title="Quick Actions">
            <div className="space-y-2">
              <Link to="/applications/new" className="block">
                <Button className="w-full" size="sm">Create Application</Button>
              </Link>
              <Link to="/tasks" className="block">
                <Button className="w-full" size="sm" variant="secondary">Assign Task</Button>
              </Link>
              <Link to="/documents" className="block">
                <Button className="w-full" size="sm" variant="secondary">Upload Document</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
