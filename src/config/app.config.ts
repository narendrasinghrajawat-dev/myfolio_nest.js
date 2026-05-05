import { Injectable } from '@nestjs/common';

@Injectable()
export class AppConfigService {
  private readonly env: NodeJS.ProcessEnv;

  constructor() {
    this.env = process.env;
  }

  get port(): number {
    return parseInt(this.env['PORT'] || '3000', 10);
  }

  get nodeEnv(): string {
    return this.env['NODE_ENV'] || 'development';
  }

  get isDevelopment(): boolean {
    return this.nodeEnv === 'development';
  }

  get isProduction(): boolean {
    return this.nodeEnv === 'production';
  }

  get isTest(): boolean {
    return this.nodeEnv === 'test';
  }

  get mongodbUri(): string {
    return this.env['MONGODB_URI'] || 'mongodb://localhost:27017/codewithnarendra';
  }

  get jwtSecret(): string {
    return this.env['JWT_SECRET'] || 'your-secret-key';
  }

  get jwtExpiration(): string {
    return this.env['JWT_EXPIRATION'] || '7d';
  }

  get corsOrigins(): string[] {
    const origins = this.env['CORS_ORIGINS'];
    if (origins) {
      return origins.split(',');
    }
    // Allow common development ports for Flutter web, mobile emulators, and localhost
    return [
      'http://localhost:3000',
      'http://localhost:8080',
      'http://localhost:3001',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:8080',
      'http://127.0.0.1:3001',
      'http://192.168.31.141:3000',
      'http://192.168.31.141',
      'http://192.168.31.141:8080',
    ];
  }

  get apiPrefix(): string {
    return this.env['API_PREFIX'] || '/api';
  }
}
