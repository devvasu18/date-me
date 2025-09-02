'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Send, Heart, MoreVertical } from 'lucide-react'
import { dummyUsers } from '@/lib/dummyData'
import { getGuestId, isGuestUser } from '@/lib/utils'
import { User, Message } from '@/lib/types'

export default function ChatPage() {
  const router = useRouter()
  const params = useParams()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const [currentUser, setCurrentUser] = useState<string>('')
  const [otherUser, setOtherUser] = useState<User | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    const guestId = getGuestId()
    setCurrentUser(guestId)
    
    // Find the other user
    const user = dummyUsers.find(u => u.id === params.userId)
    setOtherUser(user || null)
    
    // Load initial messages (dummy data)
    if (user) {
      setMessages([
        {
          id: '1',
          senderId: user.id,
          receiverId: guestId,
          content: `Hi there! I'm ${user.name}. Nice to meet you! 😊`,
          timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
          isRead: true
        },
        {
          id: '2',
          senderId: guestId,
          receiverId: user.id,
          content: 'Hello! Nice to meet you too! I saw your profile and thought you seemed really interesting.',
          timestamp: new Date(Date.now() - 1000 * 60 * 25), // 25 minutes ago
          isRead: true
        },
        {
          id: '3',
          senderId: user.id,
          receiverId: guestId,
          content: 'Thank you! I love that you\'re interested in getting to know me. What caught your attention?',
          timestamp: new Date(Date.now() - 1000 * 60 * 20), // 20 minutes ago
          isRead: true
        }
      ])
    }
  }, [params.userId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !otherUser) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: currentUser,
      receiverId: otherUser.id,
      content: newMessage.trim(),
      timestamp: new Date(),
      isRead: false
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')
    
    // Simulate typing indicator
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      // Simulate response
      const responses = [
        "That's really interesting! Tell me more about that.",
        "I love that perspective! 😊",
        "You seem like such a thoughtful person.",
        "I'd love to hear more about your experiences.",
        "That sounds amazing! I'm so glad you shared that with me."
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        senderId: otherUser.id,
        receiverId: currentUser,
        content: randomResponse,
        timestamp: new Date(),
        isRead: true
      }
      
      setMessages(prev => [...prev, responseMessage])
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  if (!otherUser) {
    return (
      <div className="min-h-screen bg-gradient-romantic flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">User not found</h1>
          <button 
            onClick={() => router.push('/discover')}
            className="btn-primary"
          >
            Back to Discover
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-romantic flex flex-col">
      {/* Chat header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/30 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.push('/discover')}
              className="p-2 hover:bg-white/50 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            
            <img 
              src={otherUser.photo} 
              alt={otherUser.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-800">{otherUser.name}</h1>
              <p className="text-sm text-gray-500">{otherUser.location}</p>
            </div>
            
            <button className="p-2 hover:bg-white/50 rounded-full transition-colors">
              <MoreVertical className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((message) => {
          const isOwnMessage = message.senderId === currentUser
          const sender = isOwnMessage ? null : otherUser
          
          return (
            <div 
              key={message.id} 
              className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-xs lg:max-w-md ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}>
                {!isOwnMessage && (
                  <img 
                    src={sender?.photo} 
                    alt={sender?.name}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  />
                )}
                
                <div className={`flex flex-col ${isOwnMessage ? 'items-end' : 'items-start'}`}>
                  <div 
                    className={`px-4 py-2 rounded-2xl ${
                      isOwnMessage 
                        ? 'bg-gradient-to-r from-love-500 to-romantic-500 text-white' 
                        : 'bg-white/90 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <span className="text-xs text-gray-500 mt-1">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-xs lg:max-w-md">
              <img 
                src={otherUser.photo} 
                alt={otherUser.name}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
              />
              <div className="bg-white/90 px-4 py-2 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message input */}
      <div className="bg-white/80 backdrop-blur-sm border-t border-white/30 p-4">
        <div className="container mx-auto">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="w-full px-4 py-3 pr-12 bg-white/90 border border-gray-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-love-500 focus:border-transparent"
                rows={1}
                style={{ minHeight: '48px', maxHeight: '120px' }}
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1">
                <Heart className="w-5 h-5 text-love-400 hover:text-love-500 transition-colors" />
              </button>
            </div>
            <button 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
