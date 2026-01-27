import { create } from 'zustand'
import { AIConversation } from '@/types'

interface AIState {
  conversations: AIConversation[]
  activeConversationId: string | null
  setConversations: (conversations: AIConversation[]) => void
  addConversation: (conversation: AIConversation) => void
  setActiveConversation: (id: string | null) => void
  updateConversation: (id: string, data: Partial<AIConversation>) => void
}

export const useAIStore = create<AIState>((set) => ({
  conversations: [],
  activeConversationId: null,
  setConversations: (conversations) => set({ conversations }),
  addConversation: (conversation) => set((state) => ({
    conversations: [conversation, ...state.conversations]
  })),
  setActiveConversation: (id) => set({ activeConversationId: id }),
  updateConversation: (id, data) => set((state) => ({
    conversations: state.conversations.map(c => c.id === id ? { ...c, ...data } : c)
  })),
}))
