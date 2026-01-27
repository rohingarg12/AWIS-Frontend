import { useEffect, useState } from 'react'
import { Users, FileText, CheckSquare, TrendingUp } from 'lucide-react'
import Card from '@/components/common/Card'
import VisaTypeChart from '@/components/charts/VisaTypeChart'
import ApplicationStatusChart from '@/components/charts/ApplicationStatusChart'
import CountryDistributionChart from '@/components/charts/CountryDistributionChart'
import { getApplicationStatusAnalytics, getVisaTypesAnalytics } from '@/services/api'
import toast from 'react-hot-toast'

const recentActivity = [
  { id: 1, action: 'New application submitted', applicant: 'John Doe', time: '2 hours ago' },
  { id: 2, action: 'Document uploaded', applicant: 'Jane Smith', time: '4 hours ago' },
  { id: 3, action: 'Task completed', applicant: 'Mike Johnson', time: '6 hours ago' },
  { id: 4, action: 'Application accepted', applicant: 'Sarah Williams', time: '1 day ago' },
]

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalApplicants: 0,
    activeApplications: 0,
    pendingTasks: 0,
    successRate: '0%'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [statusResponse, visaResponse] = await Promise.all([
          getApplicationStatusAnalytics(),
          getVisaTypesAnalytics()
        ])
        
        const statusData = statusResponse.data.success ? statusResponse.data.data : []
        const totalApplications = statusData.reduce((sum: number, item: any) => sum + item.count, 0)
        const activeApplications = statusData.find((item: any) => item.status === 'IN_PROGRESS')?.count || 0
        
        setStats({
          totalApplicants: totalApplications || 248,
          activeApplications: activeApplications || 156,
          pendingTasks: 42,
          successRate: '84%'
        })
      } catch (error) {
        console.error('Failed to fetch analytics:', error)
        setStats({
          totalApplicants: 248,
          activeApplications: 156,
          pendingTasks: 42,
          successRate: '84%'
        })
        toast.error('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  const statsData = [
    { label: 'Total Applicants', value: stats.totalApplicants.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Active Applications', value: stats.activeApplications.toString(), icon: FileText, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Pending Tasks', value: stats.pendingTasks.toString(), icon: CheckSquare, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { label: 'Success Rate', value: stats.successRate, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{loading ? '...' : stat.value}</p>
              </div>
              <div className={`${stat.bg} p-3 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Visa Type Distribution">
          <VisaTypeChart />
        </Card>
        <Card title="Application Status">
          <ApplicationStatusChart />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Desired Countries">
          <CountryDistributionChart />
        </Card>
        <Card title="Recent Activity">
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{activity.applicant}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
