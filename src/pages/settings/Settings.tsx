import { useState } from 'react'
import { User, Lock, Palette, Mail, Bell as BellIcon } from 'lucide-react'
import Card from '@/components/common/Card'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: BellIcon },
  { id: 'email', label: 'Email Templates', icon: Mail },
]

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const { user, updateUser } = useAuthStore()

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully!')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your account settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </Card>

        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <Card title="Profile Information">
              <div className="space-y-4">
                <Input label="Full Name" defaultValue={user?.name} />
                <Input label="Email" type="email" defaultValue={user?.email} disabled />
                <Input label="Phone" placeholder="+1 234 567 8900" />
                <Input label="Organization" placeholder="Your Company" />
                <Button onClick={handleSaveProfile}>Save Changes</Button>
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card title="Change Password">
              <div className="space-y-4">
                <Input label="Current Password" type="password" />
                <Input label="New Password" type="password" />
                <Input label="Confirm New Password" type="password" />
                <Button>Update Password</Button>
              </div>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card title="Appearance Settings">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Theme</label>
                  <div className="flex gap-4">
                    <button className="px-4 py-2 border-2 border-primary-600 rounded-lg">Light</button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg">Dark</button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg">System</button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Brand Color</label>
                  <input type="color" defaultValue="#3b82f6" className="w-20 h-10 rounded cursor-pointer" />
                </div>
                <Button>Save Preferences</Button>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card title="Notification Preferences">
              <div className="space-y-4">
                {['Email notifications', 'Task reminders', 'Application updates', 'AI insights'].map((item) => (
                  <label key={item} className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span>{item}</span>
                  </label>
                ))}
                <Button>Save Preferences</Button>
              </div>
            </Card>
          )}

          {activeTab === 'email' && (
            <Card title="Email Templates">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Welcome Email</label>
                  <textarea className="input-field min-h-[150px]" defaultValue="Dear {name},\n\nWelcome to AWIS CRM..." />
                </div>
                <Button>Save Template</Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
