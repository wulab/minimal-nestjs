import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * CONTROLLERS handle incoming HTTP requests and return responses.
 * Similar to Express route handlers, but organized with decorators.
 *
 * Decorators are the @ symbols you see (like @Controller, @Get, @Post).
 * They add metadata and functionality to classes and methods.
 */
@Controller() // This makes the class a controller. Empty path means root "/"
export class AppController {
  /**
   * DEPENDENCY INJECTION: Instead of creating AppService ourselves,
   * NestJS automatically provides it through the constructor.
   * This is one of NestJS's most powerful features!
   */
  constructor(private readonly appService: AppService) {}

  /**
   * GET /
   * Returns a simple welcome message
   */
  @Get()
  getHello(): string {
    // We call the service method - separation of concerns!
    // Controllers handle requests, Services handle business logic
    return this.appService.getHello();
  }

  /**
   * GET /hello/:name
   * URL parameters are captured with @Param decorator
   * Try: http://localhost:3000/hello/Alice
   */
  @Get('hello/:name')
  sayHello(@Param('name') name: string): string {
    return this.appService.sayHello(name);
  }

  /**
   * POST /greet
   * Request body is captured with @Body decorator
   * Try with curl or Postman:
   * curl -X POST http://localhost:3000/greet \
   *   -H "Content-Type: application/json" \
   *   -d '{"name":"Alice","greeting":"Hi"}'
   */
  @Post('greet')
  greet(@Body() body: { name: string; greeting?: string }) {
    return this.appService.createGreeting(body.name, body.greeting);
  }
}
