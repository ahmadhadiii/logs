import { Entity, Column, IsEmail, IsString, IsEnum } from 'typeorm';
import { CoreEntity } from '../core.entity';
import { Prisma, Role } from '@prisma/client';

@Entity()
export class Account extends CoreEntity{
  @Column({ default: '' })
  @IsString()
  userName: string;

  @Column()
  @IsString()
  password: string;

  @Column({ type: 'enum', enum: Role, default: Role.USER })
  @IsEnum(Role)
  role: Role;
}