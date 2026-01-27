import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Badge from '@/components/common/Badge'
import { getStudentApplicants } from '@/services/api'
import toast from 'react-hot-toast'

export default function StudentApplicantsList() {
  const [search, setSearch] = useState('')
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await getStudentApplicants()
        if (response.data.success) {
          setApplicants(response.data.data || [])
        } else {
          throw new Error(response.data.error || 'Failed to fetch applicants')
        }
      } catch (error: any) {
        console.error('Failed to fetch applicants:', error)
        const message = error.response?.data?.error || error.message || 'Failed to load applicants'
        toast.error(message)
        setApplicants([])
      } finally {
        setLoading(false)
      }
    }

    fetchApplicants()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Student Applicants</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage student visa applicants</p>
        </div>
        <Link to="/applicants/students/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Applicant
          </Button>
        </Link>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search applicants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Name</th>
                <th className="text-left py-3 px-4 font-semibold">Email</th>
                <th className="text-left py-3 px-4 font-semibold">Nationality</th>
                <th className="text-left py-3 px-4 font-semibold">Preferred Countries</th>
                <th className="text-left py-3 px-4 font-semibold">Created</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500">
                    Loading applicants...
                  </td>
                </tr>
              ) : applicants.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500">
                    No applicants found
                  </td>
                </tr>
              ) : (
                applicants.map((applicant: any) => (
                  <tr key={applicant.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="py-3 px-4">
                      <Link to={`/applicants/students/${applicant.id}`} className="font-medium hover:text-primary-600">
                        {applicant.firstName} {applicant.lastName}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{applicant.email}</td>
                    <td className="py-3 px-4">{applicant.nationality}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1 flex-wrap">
                        {applicant.preferredCountries?.slice(0, 2).map((country: string) => (
                          <Badge key={country} size="sm">{country}</Badge>
                        ))}
                        {applicant.preferredCountries?.length > 2 && (
                          <Badge size="sm">+{applicant.preferredCountries.length - 2}</Badge>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {new Date(applicant.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <Link to={`/applicants/students/${applicant.id}`}>
                        <Button size="sm" variant="ghost">View</Button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
