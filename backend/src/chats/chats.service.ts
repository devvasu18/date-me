import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Chat, ChatDocument, Message } from './schemas/chat.schema';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class ChatsService {
  constructor(
    @InjectModel(Chat.name) private chatModel: Model<ChatDocument>,
  ) {}

  async createChat(participant1: string, participant2: string): Promise<ChatDocument> {
    // Check if chat already exists
    const existingChat = await this.chatModel.findOne({
      participants: { $all: [participant1, participant2] }
    });

    if (existingChat) {
      return existingChat;
    }

    // Create new chat
    const chat = new this.chatModel({
      participants: [participant1, participant2],
      messages: [],
    });

    return chat.save();
  }

  async getChat(participant1: string, participant2: string): Promise<Chat> {
    const chat = await this.chatModel.findOne({
      participants: { $all: [participant1, participant2] }
    }).exec();

    if (!chat) {
      throw new NotFoundException('Chat not found');
    }

    return chat;
  }

  async getUserChats(userId: string): Promise<Chat[]> {
    return this.chatModel.find({
      participants: userId,
      isActive: true
    }).sort({ lastMessageAt: -1 }).exec();
  }

  async addMessage(createMessageDto: CreateMessageDto): Promise<Message> {
    const { senderId, receiverId, content } = createMessageDto;

    // Find or create chat
    let chat: ChatDocument | null = await this.chatModel.findOne({
      participants: { $all: [senderId, receiverId] }
    });

    if (!chat) {
      chat = await this.createChat(senderId, receiverId);
    }

    // Create message
    const message: Message = {
      senderId,
      receiverId,
      content,
      isRead: false,
      timestamp: new Date(),
    };

    // Add message to chat
    chat.messages.push(message);
    chat.lastMessageAt = new Date();
    await chat.save();

    return message;
  }

  async markMessagesAsRead(chatId: string, userId: string): Promise<void> {
    await this.chatModel.updateOne(
      { _id: chatId, 'messages.receiverId': userId },
      { $set: { 'messages.$.isRead': true } }
    );
  }

  async getChatMessages(chatId: string): Promise<Message[]> {
    const chat = await this.chatModel.findById(chatId).exec();
    if (!chat) {
      throw new NotFoundException('Chat not found');
    }
    return chat.messages;
  }
}
