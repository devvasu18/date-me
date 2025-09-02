import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { ChatsService } from './chats.service';
import { CreateMessageDto } from './dto/create-message.dto';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:3000',
    credentials: true,
  },
})
export class ChatsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private connectedUsers = new Map<string, string>(); // userId -> socketId

  constructor(private readonly chatsService: ChatsService) {}

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
    
    // Remove user from connected users
    for (const [userId, socketId] of this.connectedUsers.entries()) {
      if (socketId === client.id) {
        this.connectedUsers.delete(userId);
        break;
      }
    }
  }

  @SubscribeMessage('join')
  handleJoin(@MessageBody() data: { userId: string }, @ConnectedSocket() client: Socket) {
    const { userId } = data;
    this.connectedUsers.set(userId, client.id);
    client.join(`user_${userId}`);
    console.log(`User ${userId} joined with socket ${client.id}`);
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody() createMessageDto: CreateMessageDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Save message to database
      const message = await this.chatsService.addMessage(createMessageDto);
      
      // Emit to sender
      client.emit('messageReceived', message);
      
      // Emit to receiver if online
      const receiverSocketId = this.connectedUsers.get(createMessageDto.receiverId);
      if (receiverSocketId) {
        client.to(receiverSocketId).emit('messageReceived', message);
      }
      
      return message;
    } catch (error) {
      client.emit('error', { message: 'Failed to send message' });
    }
  }

  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: { userId: string; receiverId: string; isTyping: boolean },
    @ConnectedSocket() client: Socket,
  ) {
    const { receiverId, isTyping } = data;
    const receiverSocketId = this.connectedUsers.get(receiverId);
    
    if (receiverSocketId) {
      client.to(receiverSocketId).emit('userTyping', {
        userId: data.userId,
        isTyping,
      });
    }
  }

  @SubscribeMessage('markAsRead')
  async handleMarkAsRead(
    @MessageBody() data: { chatId: string; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      await this.chatsService.markMessagesAsRead(data.chatId, data.userId);
      client.emit('messagesRead', { chatId: data.chatId });
    } catch (error) {
      client.emit('error', { message: 'Failed to mark messages as read' });
    }
  }
}
