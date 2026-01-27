import { useState } from 'react'
import { Plus, CheckCircle2 } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'
import Modal from '@/components/common/Modal'
import TaskForm from '@/components/forms/TaskForm'
import { mockTasks } from '@/data/mockData'
import { motion } from 'framer-motion'

const priorityColors: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
  low: 'default',
  medium: 'info',
  high: 'warning',
  urgent: 'danger'
}

const statusColors: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
  pending: 'warning',
  in_progress: 'info',
  completed: 'success',
  overdue: 'danger'
}

export default function TasksList() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [tasks, setTasks] = useState(mockTasks)

  const handleComplete = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: 'completed' as const } : t))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tasks</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your tasks and workflows</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Task
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-600">{tasks.filter(t => t.status === 'pending').length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Pending</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">{tasks.filter(t => t.status === 'in_progress').length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">In Progress</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">{tasks.filter(t => t.status === 'completed').length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Completed</p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="space-y-3">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{task.title}</h3>
                    <Badge variant={priorityColors[task.priority]} size="sm">
                      {task.priority}
                    </Badge>
                    <Badge variant={statusColors[task.status]} size="sm">
                      {task.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{task.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    <span>Assigned to: {task.assignedToName}</span>
                  </div>
                </div>
                {task.status !== 'completed' && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleComplete(task.id)}
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <TaskForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  )
}
