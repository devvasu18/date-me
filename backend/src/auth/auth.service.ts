import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';
import { CreateUserDto } from '../users/dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const { password: _, ...result } = user.toObject();
    return result;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user._id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        age: user.age,
        bio: user.bio,
        location: user.location,
        interests: user.interests,
        photo: user.photo,
      },
    };
  }

  async register(createUserDto: CreateUserDto): Promise<any> {
    try {
      console.log('AuthService register called with:', createUserDto);
      
      // Check if user already exists
      const existingUser = await this.userModel.findOne({ email: createUserDto.email });
      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

      // Create user
      const user = new this.userModel({
        ...createUserDto,
        password: hashedPassword,
      });

      console.log('User model created:', user);
      const savedUser = await user.save();
      console.log('User saved successfully:', savedUser);
      
      const { password: _, ...result } = savedUser.toObject();
      return result;
    } catch (error) {
      console.error('AuthService register error:', error);
      throw error;
    }
  }

  async convertGuestToUser(guestId: string, createUserDto: CreateUserDto): Promise<any> {
    // Check if user already exists
    const existingUser = await this.userModel.findOne({ email: createUserDto.email });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // Create user with guest ID reference
    const user = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
      guestId,
    });

    const savedUser = await user.save();
    const { password: _, ...result } = savedUser.toObject();
    return result;
  }
}
