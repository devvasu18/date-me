export interface User {
  id: string
  name: string
  age: number
  bio: string
  photo: string
  interests: string[]
  location: string
  isGuest?: boolean
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: Date
  isRead: boolean
}

export interface Chat {
  id: string
  participants: string[]
  messages: Message[]
  lastMessage?: Message
  updatedAt: Date
}

export interface GuestUser {
  id: string
  chats: string[]
  createdAt: Date
}
