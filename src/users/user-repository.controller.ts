import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { userrepository } from 'src/user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import type { DB } from 'sql/types';
import type { Insertable, Updateable } from 'kysely';
import { Logger } from 'winston';
import { Inject } from '@nestjs/common';
type UserRow = DB['User'];
type NewUser = Insertable<UserRow>;
type UserUpdate = Updateable<UserRow>;

@Controller('user-repo')
@UseGuards(AuthGuard)
export class UserRepositoryController {
  constructor(
    private readonly userRepository: userrepository,
    @Inject('LOGGER') private readonly logger: Logger,
  ) {}

  @Get()
  findUsers(@Query() query: Record<string, string>) {
    const criteria: { id?: number; username?: string } = {};

    if (query.id) {
      criteria.id = Number(query.id);
    }

    if (query.username) {
      criteria.username = query.username;
    }

    return this.userRepository.findUsers(criteria);
  }

  @Get(':id')
  findUserById(@Param('id') id: string) {
    this.logger.info;
    return this.userRepository.findUserById(Number(id));
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    const newUser: NewUser = {
      Username: body.Username,
      password: body.password,
      email: body.email,
    };

    return this.userRepository.createUser(newUser);
  }

  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() body: UserUpdate) {
    return this.userRepository.updateUser(Number(id), body);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.userRepository.deletePerson(Number(id));
  }
}
