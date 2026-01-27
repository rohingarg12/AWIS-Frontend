import { Bell, CheckCheck } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'
import { useNotificationStore } from '@/store/notificationStore'
import { mockNotifications } from '@/data/mockData'
import { useEffect } from 'react'

const typeColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  task: 'warning',
  application: 'info',
  payment: 'success',
  ai: 'default',
  system: 'default'
}

export default function Notifications() {
  const { notifications, setNotifications, markAsRead, markAllAsRead } = useNotificationStore()

  useEffect(() => {
    setNotifications(mockNotifications)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Stay updated with your activities</p>
        </div>
        <Button onClick={markAllAsRead} variant="secondary">
          <CheckCheck className="w-4 h-4 mr-2" />
          Mark All Read
        </Button>
      </div>

      <Card>
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 dark:text-gray-400">No notifications</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  notification.read
                    ? 'border-gray-200 dark:border-gray-700 bg-transparent'
                    : 'border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-900/20'
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold">{notification.title}</h3>
                      <Badge variant={typeColors[notification.type]} size="sm">
                        {notification.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-primary-600 rounded-full mt-2" />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
