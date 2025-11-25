import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * This is the entry point of your NestJS application.
 * Think of it like the main() function in other languages.
 */
async function bootstrap() {
  // Create a NestJS application instance
  // Similar to creating an Express app, but with NestJS superpowers!
  const app = await NestFactory.create(AppModule);

  // Start the server on port 3000
  await app.listen(3000);

  console.log('🚀 Server is running on http://localhost:3000');
  console.log('Try these endpoints:');
  console.log('  GET  http://localhost:3000/');
  console.log('  GET  http://localhost:3000/hello/YourName');
  console.log('  POST http://localhost:3000/greet');
  console.log('  GET  http://localhost:3000/users');
  console.log('  POST http://localhost:3000/users');
}

// Start the application
bootstrap();
