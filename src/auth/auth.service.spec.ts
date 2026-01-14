import { Test, TestingModule } from '@nestjs/testing';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { userrepository } from 'src/user.repository';
import { jwtConstants } from './constants';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;
  const userRepoMock = {
    findUserByEmail: jest.fn(),
    clearEmailOtp: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        JwtModule.register({
          secret: jwtConstants.secret,
          signOptions: { expiresIn: jwtConstants.expiresIn },
        }),
      ],
      providers: [
        AuthService,
        { provide: UsersService, useValue: {} },
        { provide: userrepository, useValue: userRepoMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
    jest.clearAllMocks();
  });

  it('returns tokens on successful login', async () => {
    const email = 'test@example.com';
    const otpToken = 123456;

    userRepoMock.findUserByEmail.mockResolvedValue({
      id: 1,
      email,
      otptoken: otpToken,
      otpexpiresat: new Date(Date.now() + 60_000),
    });

    const result = await service.login(otpToken, email);

    expect(result.access_token).toBeDefined();
    expect(result.refresh_token).toBeDefined();
    expect(userRepoMock.clearEmailOtp).toHaveBeenCalledWith(1);
  });

  it('issues new tokens when refresh token is valid', async () => {
    const email = 'refresh@example.com';
    userRepoMock.findUserByEmail.mockResolvedValue({
      id: 1,
      email,
      otptoken: null,
      otpexpiresat: null,
    });

    const refreshToken = await jwtService.signAsync(
      { email },
      {
        secret: jwtConstants.refreshSecret,
        expiresIn: jwtConstants.refreshExpiresIn,
      },
    );

    const result = await service.refresh(refreshToken);

    expect(result.access_token).toBeDefined();
    expect(result.refresh_token).toBeDefined();
  });
});
