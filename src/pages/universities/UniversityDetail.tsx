import { useParams } from 'react-router-dom'
import { Globe, MapPin, Award } from 'lucide-react'
import Card from '@/components/common/Card'
import Badge from '@/components/common/Badge'
import { mockUniversities } from '@/data/mockData'

export default function UniversityDetail() {
  const { id } = useParams()
  const university = mockUniversities[0]

  if (!university) return <div>University not found</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{university.name}</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {university.city}, {university.country}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-primary-600" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">World Ranking</p>
              <p className="text-2xl font-bold">#{university.ranking}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-primary-600" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
              <p className="text-lg font-semibold">{university.city}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <Globe className="w-8 h-8 text-primary-600" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Website</p>
              <a href={university.website} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                Visit
              </a>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Available Programs">
        <div className="space-y-4">
          {university.programs.map((program) => (
            <div key={program.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-lg">{program.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <Badge>{program.degree}</Badge>
                    <Badge variant="info">{program.duration}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Tuition Fee</p>
                  <p className="text-xl font-bold text-primary-600">${program.tuitionFee.toLocaleString()}</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">Requirements:</p>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {program.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
