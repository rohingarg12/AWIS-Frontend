import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Badge from '@/components/common/Badge'
import { mockUniversities } from '@/data/mockData'

export default function UniversitiesList() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Universities</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Browse and manage universities</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add University
        </Button>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search universities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockUniversities.map((university) => (
            <Link key={university.id} to={`/universities/${university.id}`}>
              <div className="card p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{university.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {university.city}, {university.country}
                    </p>
                  </div>
                  <Badge variant="info">#{university.ranking}</Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {university.programs.length} Programs Available
                  </p>
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary-600 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}
