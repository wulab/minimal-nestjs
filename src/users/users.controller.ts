import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from '../entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async list(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Get(':id')
  async get(@Param('id') id: string): Promise<User | null> {
    return this.usersService.findOne(Number(id));
  }

  @Post()
  async create(@Body() body: { name: string; email: string }): Promise<User> {
    return this.usersService.create(body);
  }
}
