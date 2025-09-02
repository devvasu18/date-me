import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  age: number;

  @Prop({ required: true })
  bio: string;

  @Prop({ required: true })
  location: string;

  @Prop({ type: [String], default: [] })
  interests: string[];

  @Prop({ default: null })
  photo: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: [String], default: [] })
  chatIds: string[];

  @Prop({ default: null })
  guestId: string; // For guest to user conversion
}

export const UserSchema = SchemaFactory.createForClass(User);
