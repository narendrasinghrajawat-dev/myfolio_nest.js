import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AppConfigService } from './config/app.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  // In development: allows all localhost/127.0.0.1 origins (Flutter web uses a random port)
  // In production: uses CORS_ORIGINS env var
  app.enableCors({
    origin: new AppConfigService().corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Accept-Language'],
  });

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  // API documentation (setup before global prefix to make it accessible at root)
  const config = new DocumentBuilder()
    .setTitle('CodeWithNarendra API')
    .setDescription('Portfolio management API')
    .setVersion('1.0')
    .addServer('http://localhost:3000/api', 'Local Development')
    .addServer('http://192.168.31.141:3000/api', 'Mobile Device')
    .addTag('auth')
    .addTag('projects')
    .addTag('skills')
    .addTag('education')
    .addTag('about')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  // Global prefix for all routes
  app.setGlobalPrefix(new AppConfigService().apiPrefix);

  const port = new AppConfigService().port;
  // Bind to 0.0.0.0 to allow access from other devices on the network
  await app.listen(port, '0.0.0.0');

  console.log(`🚀 Application is running on: http://localhost:${port}${new AppConfigService().apiPrefix}`);
  console.log(`📱 For mobile devices use: http://192.168.31.141:${port}${new AppConfigService().apiPrefix}`);
}

bootstrap();
