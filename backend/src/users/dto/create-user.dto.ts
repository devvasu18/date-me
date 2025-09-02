import { IsEmail, IsString, IsNumber, IsArray, IsOptional, MinLength, Min, Max } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsNumber()
  @Min(18)
  @Max(100)
  age: number;

  @IsString()
  @MinLength(5)
  bio: string;

  @IsString()
  location: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  interests?: string[];

  @IsString()
  @IsOptional()
  photo?: string;

  @IsString()
  @IsOptional()
  guestId?: string; // For guest conversion
}
