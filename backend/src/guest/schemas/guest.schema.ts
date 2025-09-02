import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type GuestDocument = Guest & Document;

@Schema({ timestamps: true })
export class Guest {
  @Prop({ required: true, unique: true })
  guestId: string;

  @Prop({ type: [String], default: [] })
  chatIds: string[];

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: null })
  convertedToUserId: string; // Reference to user if converted
}

export const GuestSchema = SchemaFactory.createForClass(Guest);
