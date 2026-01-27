import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import { mockTouristApplicants } from '@/data/mockData'

export default function TouristApplicantsList() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tourist Applicants</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage tourist visa applicants</p>
        </div>
        <Link to="/applicants/tourists/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Applicant
          </Button>
        </Link>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search applicants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Name</th>
                <th className="text-left py-3 px-4 font-semibold">Email</th>
                <th className="text-left py-3 px-4 font-semibold">Destination</th>
                <th className="text-left py-3 px-4 font-semibold">Travel Dates</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockTouristApplicants.map((applicant) => (
                <tr key={applicant.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="py-3 px-4">
                    <Link to={`/applicants/tourists/${applicant.id}`} className="font-medium hover:text-primary-600">
                      {applicant.firstName} {applicant.lastName}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{applicant.email}</td>
                  <td className="py-3 px-4">{applicant.destinationCountry}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                    {applicant.travelDates.from} to {applicant.travelDates.to}
                  </td>
                  <td className="py-3 px-4">
                    <Link to={`/applicants/tourists/${applicant.id}`}>
                      <Button size="sm" variant="ghost">View</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
