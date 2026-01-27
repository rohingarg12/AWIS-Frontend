import { Check, CreditCard } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'

const plans = [
  {
    name: 'Free',
    price: 0,
    features: ['5 Applicants', '1 Consultant', '10 AI Queries/month', '1GB Storage'],
    current: false
  },
  {
    name: 'Starter',
    price: 49,
    features: ['50 Applicants', '3 Consultants', '100 AI Queries/month', '10GB Storage', 'Email Support'],
    current: true
  },
  {
    name: 'Professional',
    price: 149,
    features: ['200 Applicants', '10 Consultants', 'Unlimited AI Queries', '50GB Storage', 'Priority Support', 'Custom Branding'],
    current: false
  },
  {
    name: 'Enterprise',
    price: 499,
    features: ['Unlimited Applicants', 'Unlimited Consultants', 'Unlimited AI Queries', '500GB Storage', '24/7 Support', 'Custom Integration', 'Dedicated Account Manager'],
    current: false
  }
]

export default function Billing() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Billing & Subscription</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your subscription and billing</p>
      </div>

      <Card title="Current Plan">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Starter Plan</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">$49/month • Renews on Feb 15, 2024</p>
          </div>
          <Badge variant="success">Active</Badge>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Applicants</p>
            <p className="text-2xl font-bold">24 / 50</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Consultants</p>
            <p className="text-2xl font-bold">2 / 3</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">AI Queries</p>
            <p className="text-2xl font-bold">67 / 100</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Storage</p>
            <p className="text-2xl font-bold">3.2 / 10 GB</p>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="text-2xl font-bold mb-4">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <Card key={plan.name} className={plan.current ? 'border-2 border-primary-600' : ''}>
              {plan.current && (
                <Badge variant="success" className="mb-4">Current Plan</Badge>
              )}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-gray-600 dark:text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.current ? 'secondary' : 'primary'}
                disabled={plan.current}
              >
                {plan.current ? 'Current Plan' : 'Upgrade'}
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <Card title="Payment Method">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <CreditCard className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="font-medium">•••• •••• •••• 4242</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Expires 12/25</p>
          </div>
          <Button variant="secondary">Update</Button>
        </div>
      </Card>
    </div>
  )
}
