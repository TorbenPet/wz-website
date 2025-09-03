import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import express from 'express';
import cookieParser from 'cookie-parser';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
import './logging/httpTransport'; // Ensure HTTP transport is initialized

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    app.setGlobalPrefix('api'); // All your NestJS routes will be prefixed with `/api`

    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    );

    const clientPath = join(__dirname, '..', 'client');

    app.use(express.static(clientPath));
    app.use(cookieParser());

    const isDev = configService.get('NODE_ENV') === 'development';

    if (!isDev) {
      // Handle React routing (all non-API routes)
      app.use((req, res, next) => {
        if (req.path.startsWith('/api')) {
          return next(); // Pass to NestJS API
        }

        res.sendFile(join(clientPath, 'index.html')); // Serve React's `index.html`
      });
    }

    const PORT = process.env.PORT ?? 3000;

    await app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(
      'Failed to bootstrap application (logger not available):',
      error,
    );

    process.exit(1);
  }
}
bootstrap();
