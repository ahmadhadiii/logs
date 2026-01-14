import {
  Body,
  Controller,
  Get,
  Inject,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { Logger } from 'winston';
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    @Inject('LOGGER') private readonly logger: Logger,
  ) {}

  @Post('register')
  register(@Body() Dto: CreateUserDto) {
    return this.authService.register(Dto);
  }

  @Post('login')
  async login(@Body() body: { otpToken: number; email: string }) {
    const { email, otpToken } = body;
    this.logger.info(`Login attempt: ${email}`);

    try {
      const result = await this.authService.login(otpToken, email);
      this.logger.info(`Login success: ${email}`);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`Login error for ${email}: ${message}`);
      throw err;
    }
  }

  @Post('refresh')
  refresh(@Body() body: { refreshToken: string }) {
    return this.authService.refresh(body.refreshToken);
  }

  @Post('reset')
  reset(@Body() body: { email: string }) {
    return this.authService.forgetpassword(body.email);
  }
  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
