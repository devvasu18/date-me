import { io, Socket } from 'socket.io-client'

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001'

class SocketService {
  private socket: Socket | null = null

  connect() {
    if (!this.socket) {
      this.socket = io(SOCKET_URL, {
        transports: ['websocket'],
        autoConnect: true,
      })
    }
    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  joinUser(userId: string) {
    if (this.socket) {
      this.socket.emit('join', { userId })
    }
  }

  sendMessage(messageData: {
    senderId: string
    receiverId: string
    content: string
  }) {
    if (this.socket) {
      this.socket.emit('sendMessage', messageData)
    }
  }

  onMessageReceived(callback: (message: any) => void) {
    if (this.socket) {
      this.socket.on('messageReceived', callback)
    }
  }

  onUserTyping(callback: (data: { userId: string; isTyping: boolean }) => void) {
    if (this.socket) {
      this.socket.on('userTyping', callback)
    }
  }

  onError(callback: (error: any) => void) {
    if (this.socket) {
      this.socket.on('error', callback)
    }
  }

  emitTyping(userId: string, receiverId: string, isTyping: boolean) {
    if (this.socket) {
      this.socket.emit('typing', { userId, receiverId, isTyping })
    }
  }

  markAsRead(chatId: string, userId: string) {
    if (this.socket) {
      this.socket.emit('markAsRead', { chatId, userId })
    }
  }

  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners()
    }
  }
}

export const socketService = new SocketService()
export default socketService
