import { useParams } from 'react-router-dom'
import { Mail, Phone, Calendar, Globe, FileText, MapPin } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import { mockTouristApplicants } from '@/data/mockData'

export default function TouristApplicantProfile() {
  const { id } = useParams()
  const applicant = mockTouristApplicants[0]

  if (!applicant) return <div>Applicant not found</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{applicant.firstName} {applicant.lastName}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Tourist Visa Applicant</p>
        </div>
        <Button>Edit Profile</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Personal Information">
          <div className="space-y-4">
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

        <Card title="Travel Information">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Destination</p>
                <p className="font-medium">{applicant.destinationCountry}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Travel Dates</p>
                <p className="font-medium">{applicant.travelDates.from} to {applicant.travelDates.to}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Purpose</p>
              <p className="font-medium">{applicant.purpose}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
