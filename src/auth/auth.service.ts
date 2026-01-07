import { HttpException, Injectable } from '@nestjs/common';
import { prisma } from '../prisma';
import * as crypto from 'crypto';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  async login(email: string) {
    let user = await prisma.user.findUnique({ where: { email } });
console.log(user)
    if (!user) {
      user = await prisma.user.create({
        data: { email, role: 'manager' },
      });
    }

    const otp = crypto.randomBytes(3).toString('hex'); // 6 символов
    await prisma.user.update({
      where: { email },
      data: { otp },
    });

    return { otp };
  }

  async verify(email: string, otp: string) {
    const user = await prisma.user.findUnique({ where: { email } });
  
    if (!user || user.otp !== otp) {
      throw new HttpException('Invalid OTP or email', 401);
    }
  
    // JWT генерация
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET || 'SUPER_SECRET_KEY',
      { expiresIn: '1h' }
    );
  
    // Одноразовый OTP
    await prisma.user.update({
      where: { email },
      data: { otp: null },
    });
  
    return { token };
  }
}