import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ChatsService } from './chats.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Controller('chats')
export class ChatsController {
  constructor(private readonly chatsService: ChatsService) {}

  @Post('create')
  createChat(@Body() body: { participant1: string; participant2: string }) {
    return this.chatsService.createChat(body.participant1, body.participant2);
  }

  @Get('user/:userId')
  getUserChats(@Param('userId') userId: string) {
    return this.chatsService.getUserChats(userId);
  }

  @Get(':chatId/messages')
  getChatMessages(@Param('chatId') chatId: string) {
    return this.chatsService.getChatMessages(chatId);
  }

  @Post('message')
  addMessage(@Body() createMessageDto: CreateMessageDto) {
    return this.chatsService.addMessage(createMessageDto);
  }

  @Post(':chatId/read')
  markAsRead(@Param('chatId') chatId: string, @Body() body: { userId: string }) {
    return this.chatsService.markMessagesAsRead(chatId, body.userId);
  }
}
