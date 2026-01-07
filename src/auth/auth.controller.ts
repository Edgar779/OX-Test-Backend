import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { VerifyDto } from './dto/verify.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login or create user and generate OTP' })
  @ApiResponse({ status: 201, description: 'OTP returned' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto.email);
  }

  @Post('verify')
  @ApiOperation({ summary: 'Verify OTP and return JWT' })
  @ApiResponse({ status: 200, description: 'JWT token returned' })
  async verify(@Body() verifyDto: VerifyDto) {
    return this.authService.verify(verifyDto.email, verifyDto.otp);
  }
}