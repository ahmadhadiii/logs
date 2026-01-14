import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { userrepository } from 'src/user.repository';
import type { NewUser, UserUpdate } from 'src/types';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('user-repo')
export class UserRepositoryController {
  constructor(private readonly userRepository: userrepository) {}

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
    return this.userRepository.findUserById(Number(id));
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    const newUser: NewUser = {
      username: body.username,
      password: body.password,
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
