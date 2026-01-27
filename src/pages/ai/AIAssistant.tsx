import { useState } from 'react'
import { Send, Sparkles, TrendingUp, FileSearch } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'

const quickActions = [
  { icon: Sparkles, label: 'Suggest Universities', action: 'suggest' },
  { icon: TrendingUp, label: 'Calculate Admission Probability', action: 'probability' },
  { icon: FileSearch, label: 'Analyze Transcript', action: 'analyze' },
]

const mockMessages = [
  { id: '1', role: 'assistant' as const, content: 'Hello! I\'m Stuvis, your AI assistant. How can I help you today?', timestamp: new Date().toISOString() },
]

export default function AIAssistant() {
  const [messages, setMessages] = useState(mockMessages)
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input,
      timestamp: new Date().toISOString()
    }
    
    setMessages([...messages, userMessage])
    setInput('')
    
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: 'I understand your query. Let me help you with that...',
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, aiMessage])
    }, 1000)
  }

  return (
    <div className="h-[calc(100vh-12rem)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">AI Assistant (Stuvis Engine)</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Get intelligent recommendations and insights</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
        <div className="lg:col-span-3">
          <Card className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700'
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="text-xs mt-2 opacity-70">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button onClick={handleSend}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Quick Actions">
            <div className="space-y-2">
              {quickActions.map((action) => (
                <button
                  key={action.action}
                  className="w-full p-3 text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3"
                >
                  <action.icon className="w-5 h-5 text-primary-600" />
                  <span className="text-sm font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card title="Recent Conversations">
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                <p className="font-medium text-sm">University recommendations</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                <p className="font-medium text-sm">Admission probability</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
