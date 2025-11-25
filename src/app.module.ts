import { Module } from '@nestjs/common';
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
  // imports: [], // Other modules that this module needs
  controllers: [AppController], // Controllers handle incoming HTTP requests
  providers: [AppService],      // Services contain business logic
})
export class AppModule {}
