import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { GuestService } from './guest.service';

@Controller('guest')
export class GuestController {
  constructor(private readonly guestService: GuestService) {}

  @Post('create')
  createGuest() {
    return this.guestService.createGuest();
  }

  @Get(':guestId')
  findGuest(@Param('guestId') guestId: string) {
    return this.guestService.findGuest(guestId);
  }

  @Post(':guestId/chat')
  addChatToGuest(
    @Param('guestId') guestId: string,
    @Body() body: { chatId: string }
  ) {
    return this.guestService.addChatToGuest(guestId, body.chatId);
  }

  @Post(':guestId/convert')
  convertGuestToUser(
    @Param('guestId') guestId: string,
    @Body() body: { userId: string }
  ) {
    return this.guestService.convertGuestToUser(guestId, body.userId);
  }

  @Get(':guestId/chats')
  getGuestChats(@Param('guestId') guestId: string) {
    return this.guestService.getGuestChats(guestId);
  }
}
