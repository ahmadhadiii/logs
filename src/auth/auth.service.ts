import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { userrepository } from 'src/user.repository';
import { jwtConstants } from './constants';
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private userrepository: userrepository,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const user = await this.userrepository.createUser(createUserDto);

    const otpToken = Math.floor(100000 + Math.random() * 900000);
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await this.userrepository.setEmailOtp(user.id, otpToken, otpExpiresAt);
    const updated = await this.userrepository.setEmailOtp(
      user.id,
      otpToken,
      otpExpiresAt,
    );
    console.log('UPDATED ROW FROM setEmailOtp:', updated);

    return { message: `token was sent to ${user.email}` };
  }

  async login(otpToken: number, email: string) {
    if (!otpToken || !email) {
      throw new UnauthorizedException('invalid credentials');
    }

    const user = await this.userrepository.findUserByEmail(email);

    console.log('INPUT', otpToken, typeof otpToken, email);
    console.log('DB', user?.otptoken, typeof user?.otptoken);

    if (!user || user.otptoken !== otpToken || !user.email) {
      throw new UnauthorizedException('invalid credentials');
    }

    if (
      user.otpexpiresat &&
      new Date(user.otpexpiresat as unknown as string) < new Date()
    ) {
      throw new UnauthorizedException('otp expired');
    }

    await this.userrepository.clearEmailOtp(user.id);

    const payload = { email: user.email };

    return this.generateTokens(payload);
  }

  async forgetpassword(email: string) {
    if (!email) throw new UnauthorizedException('email does not exist');

    const user = await this.userrepository.findUserByEmail(email);
    if (!user || user.email !== email) {
      throw new UnauthorizedException('email does not exist');
    }

    return 'reset password has been sent to email';
  }

  async refresh(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('invalid refresh token');
    }

    try {
      const payload = await this.jwtService.verifyAsync<{ email: string }>(
        refreshToken,
        {
          secret: jwtConstants.refreshSecret,
        },
      );

      if (!payload.email) {
        throw new UnauthorizedException('invalid refresh token');
      }

      const user = await this.userrepository.findUserByEmail(payload.email);

      if (!user) {
        throw new UnauthorizedException('invalid refresh token');
      }

      return this.generateTokens({ email: payload.email });
    } catch {
      throw new UnauthorizedException('invalid refresh token');
    }
  }

  private async generateTokens(payload: { email: string }) {
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: jwtConstants.refreshSecret,
      expiresIn: jwtConstants.refreshExpiresIn,
    });

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }
}
