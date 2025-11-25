import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

/**
 * MODULES are the building blocks of NestJS applications.
 * Think of a module as a container that groups related code together.
 *
 * Every NestJS app has at least one module - the root module (AppModule).
 * In larger apps, you might have modules for Users, Products, Orders, etc.
 */
@Module({
  imports: [
    // Wire TypeORM up to the application using sqlite. We use file-based sqlite
    // so students can open the database and inspect it locally. Migrations are
    // used (synchronize=false), so schema changes are explicit.
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db/database.sqlite',
      synchronize: false,
      logging: false,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      migrations: [__dirname + '/migrations/*{.ts,.js}'],
    }),
    UsersModule,
  ],
  controllers: [AppController], // Controllers handle incoming HTTP requests
  providers: [AppService],      // Services contain business logic
})
export class AppModule {}
