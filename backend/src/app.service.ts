import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Date Me API - Find Your Perfect Match! 💕';
  }
}
