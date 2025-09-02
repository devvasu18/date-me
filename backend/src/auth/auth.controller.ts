import { Controller, Post, Get, Body, HttpException, HttpStatus, BadRequestException, ConflictException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('test')
  testEndpoint() {
    return { message: 'Auth endpoint is working', timestamp: new Date().toISOString() };
  }

  @Get('db-test')
  async testDatabase() {
    try {
      const count = await this.authService['userModel'].countDocuments();
      return { 
        message: 'Database connection successful', 
        userCount: count,
        timestamp: new Date().toISOString() 
      };
    } catch (error) {
      return { 
        message: 'Database connection failed', 
        error: error.message,
        timestamp: new Date().toISOString() 
      };
    }
  }

  @Post('register-simple')
  async registerSimple(@Body() body: any) {
    try {
      console.log('Simple registration attempt:', body);
      
      // Basic validation
      if (!body.email || !body.password || !body.name) {
        throw new BadRequestException('Missing required fields: email, password, name');
      }

      // Check if user already exists
      const existingUser = await this.authService['userModel'].findOne({ email: body.email });
      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      // Hash password
      const bcrypt = require('bcrypt');
      const hashedPassword = await bcrypt.hash(body.password, 10);

      // Create user
      const user = new this.authService['userModel']({
        email: body.email,
        name: body.name,
        password: hashedPassword,
        age: body.age || 25,
        bio: body.bio || 'New user',
        location: body.location || 'Unknown',
        interests: body.interests || [],
      });

      const savedUser = await user.save();
      const { password: _, ...result } = savedUser.toObject();
      
      return {
        message: 'User created successfully',
        user: result
      };
    } catch (error) {
      console.error('Simple registration error:', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Registration failed: ' + error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    try {
      const user = await this.authService.validateUser(loginDto.email, loginDto.password);
      return this.authService.login(user);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Login failed', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    try {
      console.log('Registration attempt:', createUserDto);
      const result = await this.authService.register(createUserDto);
      console.log('Registration successful:', result);
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      if (error instanceof HttpException) {
        throw error;
      }
      if (error.name === 'ValidationError') {
        throw new BadRequestException('Validation failed: ' + error.message);
      }
      throw new HttpException('Registration failed: ' + error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('convert-guest')
  async convertGuestToUser(@Body() body: { guestId: string; userData: CreateUserDto }) {
    try {
      return await this.authService.convertGuestToUser(body.guestId, body.userData);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Guest conversion failed', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
