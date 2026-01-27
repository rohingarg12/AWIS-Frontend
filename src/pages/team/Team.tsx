import { useState } from 'react'
import { UserPlus, Mail, MoreVertical } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'
import Modal from '@/components/common/Modal'
import Input from '@/components/common/Input'
import Select from '@/components/common/Select'

const mockTeam = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active', applicants: 24, tasks: 12 },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'consultant', status: 'active', applicants: 18, tasks: 8 },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'consultant', status: 'invited', applicants: 0, tasks: 0 },
]

export default function Team() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Team Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your consultants and team members</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <UserPlus className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary-600">{mockTeam.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Members</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {mockTeam.filter(m => m.status === 'active').length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Active</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {mockTeam.filter(m => m.status === 'invited').length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Pending Invites</p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Name</th>
                <th className="text-left py-3 px-4 font-semibold">Email</th>
                <th className="text-left py-3 px-4 font-semibold">Role</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Applicants</th>
                <th className="text-left py-3 px-4 font-semibold">Tasks</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockTeam.map((member) => (
                <tr key={member.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="py-3 px-4 font-medium">{member.name}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{member.email}</td>
                  <td className="py-3 px-4">
                    <Badge variant={member.role === 'admin' ? 'info' : 'default'}>
                      {member.role}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={member.status === 'active' ? 'success' : 'warning'}>
                      {member.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">{member.applicants}</td>
                  <td className="py-3 px-4">{member.tasks}</td>
                  <td className="py-3 px-4">
                    <Button size="sm" variant="ghost">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Invite Team Member">
        <div className="space-y-4">
          <Input label="Email Address" type="email" placeholder="colleague@example.com" />
          <Select
            label="Role"
            options={[
              { value: 'consultant', label: 'Consultant' },
              { value: 'manager', label: 'Manager' },
              { value: 'admin', label: 'Admin' },
            ]}
          />
          <div className="flex gap-4">
            <Button>
              <Mail className="w-4 h-4 mr-2" />
              Send Invite
            </Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
