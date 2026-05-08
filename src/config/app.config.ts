import { Injectable } from '@nestjs/common';
import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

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
    return this.env['JWT_EXPIRATION'] || '1d'; // 1 day token validity
  }

  get corsOrigin(): CorsOptions['origin'] {
    const origins = this.env['CORS_ORIGINS'];

    // In development: allow ALL localhost / 127.0.0.1 origins dynamically
    // This is required because Flutter web runs on a random Chrome port
    if (this.isDevelopment) {
      return (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
        // Allow requests with no origin (e.g. Postman, mobile apps)
        if (!origin) return callback(null, true);

        const isLocalhost =
          origin.startsWith('http://localhost') ||
          origin.startsWith('http://127.0.0.1') ||
          origin.startsWith('http://192.168.');

        if (isLocalhost) {
          callback(null, true);
        } else {
          callback(new Error(`CORS: origin '${origin}' not allowed in development`));
        }
      };
    }

    // In production: use explicit allowed origins from env
    if (origins) {
      return origins.split(',').map((o) => o.trim());
    }

    // Production fallback — update CORS_ORIGINS in .env.prod
    return ['https://codewithnarendra.com'];
  }

  get apiPrefix(): string {
    return this.env['API_PREFIX'] || '/api';
  }
}
