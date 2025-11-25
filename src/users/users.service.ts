import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.repo.find();
  }

  findOne(id: number): Promise<User | null> {
    return this.repo.findOneBy({ id });
  }

  async create(attrs: Partial<User>): Promise<User> {
    const u = this.repo.create(attrs as User);
    return this.repo.save(u);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
