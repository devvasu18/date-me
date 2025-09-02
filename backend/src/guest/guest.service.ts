import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Guest, GuestDocument } from './schemas/guest.schema';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class GuestService {
  constructor(
    @InjectModel(Guest.name) private guestModel: Model<GuestDocument>,
  ) {}

  async createGuest(): Promise<Guest> {
    const guestId = `guest_${uuidv4()}`;
    
    const guest = new this.guestModel({
      guestId,
      chatIds: [],
    });

    return guest.save();
  }

  async findGuest(guestId: string): Promise<Guest> {
    return this.guestModel.findOne({ guestId, isActive: true }).exec();
  }

  async addChatToGuest(guestId: string, chatId: string): Promise<Guest> {
    const guest = await this.guestModel.findOneAndUpdate(
      { guestId },
      { $addToSet: { chatIds: chatId } },
      { new: true }
    ).exec();

    if (!guest) {
      throw new Error('Guest not found');
    }

    return guest;
  }

  async convertGuestToUser(guestId: string, userId: string): Promise<Guest> {
    const guest = await this.guestModel.findOneAndUpdate(
      { guestId },
      { 
        convertedToUserId: userId,
        isActive: false 
      },
      { new: true }
    ).exec();

    if (!guest) {
      throw new Error('Guest not found');
    }

    return guest;
  }

  async getGuestChats(guestId: string): Promise<string[]> {
    const guest = await this.findGuest(guestId);
    return guest ? guest.chatIds : [];
  }
}
