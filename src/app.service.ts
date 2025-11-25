import { Injectable } from '@nestjs/common';

/**
 * SERVICES contain your business logic.
 * Think of them as helper classes that do the actual work.
 *
 * @Injectable() decorator tells NestJS that this class can be
 * injected into other classes (like controllers).
 * This is the key to Dependency Injection!
 */
@Injectable()
export class AppService {
  /**
   * A simple method that returns a welcome message
   */
  getHello(): string {
    return 'Welcome to NestJS! 🎉 Try the endpoints listed in the console.';
  }

  /**
   * Personalized greeting
   * @param name - The name to greet
   */
  sayHello(name: string): string {
    return `Hello, ${name}! Welcome to NestJS! 👋`;
  }

  /**
   * Create a custom greeting
   * @param name - The name to greet
   * @param greeting - Custom greeting (optional)
   */
  createGreeting(name: string, greeting: string = 'Hello'): object {
    return {
      message: `${greeting}, ${name}!`,
      timestamp: new Date().toISOString(),
      service: 'NestJS Tutorial App',
    };
  }
}
