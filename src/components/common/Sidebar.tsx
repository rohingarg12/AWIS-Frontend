import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FileText, Users, CheckSquare, GraduationCap, Bot, FolderOpen, Bell, Settings, CreditCard, UsersRound, LogOut, Plus, ChevronLeft } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import clsx from 'clsx'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Plus, label: 'New Application', path: '/applications/new' },
  { icon: FileText, label: 'Applications', path: '/applications' },
  { icon: Users, label: 'Applicants', path: '/applicants/students' },
  { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
  { icon: GraduationCap, label: 'Universities', path: '/universities' },
  { icon: Bot, label: 'AI Assistant', path: '/ai-assistant' },
  { icon: FolderOpen, label: 'Documents', path: '/documents' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: CreditCard, label: 'Billing', path: '/billing' },
  { icon: UsersRound, label: 'Team', path: '/team' },
]

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { logout } = useAuthStore()

  return (
    <aside className={clsx(
      'bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 flex flex-col',
      isOpen ? 'w-64' : 'w-20'
    )}>
      <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
        {isOpen && <h2 className="text-xl font-bold text-primary-600 dark:text-primary-400">AWIS CRM</h2>}
        <button onClick={onToggle} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <ChevronLeft className={clsx('w-5 h-5 transition-transform', !isOpen && 'rotate-180')} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
              isActive 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            )}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => logout()}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  )
}
