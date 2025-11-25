import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

/**
 * A simple User entity used for teaching TypeORM.
 * This maps to a 'users' table in sqlite once migrations are run.
 */
@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ type: 'varchar', length: 200, unique: true })
  email!: string;

  @CreateDateColumn({ type: 'datetime' })
  createdAt!: Date;
}
