import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from 'src/prisma.service';
import { userrepository } from 'src/user.repository';
import { UserRepositoryController } from './user-repository.controller';
import { LoggerModule } from 'src/logger/logger.module';
@Module({
  imports: [LoggerModule],
  controllers: [UsersController, UserRepositoryController],
  providers: [UsersService, PrismaService, userrepository],
  exports: [UsersService, userrepository],
})
export class UsersModule {}
