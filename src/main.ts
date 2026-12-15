
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';

import { AppModule } from './app.module';

function getAllowedOrigins(): string[] {
  const configuredOrigins = [
    process.env.FRONTEND_URL,
    process.env.CORS_ORIGINS,
  ]
    .filter((value): value is string => Boolean(value?.trim()))
    .flatMap((value) => value.split(','));

  const origins = configuredOrigins.map((value) => {
    const origin = value.trim();

    if (!origin || origin === '*') {
      throw new Error(
        'Invalid CORS origin. Wildcard origins are not allowed.',
      );
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(origin);
    } catch {
      throw new Error(`Invalid CORS origin: ${origin}`);
    }

    if (
      !['http:', 'https:'].includes(parsedUrl.protocol) ||
      parsedUrl.origin !== origin.replace(/\/+$/, '')
    ) {
      throw new Error(`Invalid CORS origin: ${origin}`);
    }

    return parsedUrl.origin;
  });

  return [...new Set(origins)];
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('NEXORA');

  try {
    const app = await NestFactory.create(AppModule);

    // ------------------------------------------
    // APPLICATION CONFIGURATION
    // ------------------------------------------

    const appName = process.env.APP_NAME?.trim() || 'NEXORA API';

    const portValue = process.env.PORT || '3000';
    const port = Number(portValue);

    if (
      !Number.isInteger(port) ||
      port < 1 ||
      port > 65535
    ) {
      throw new Error('Invalid PORT configuration.');
    }

    const apiPrefix = (
      process.env.API_PREFIX || 'api/v1'
    ).replace(/^\/+|\/+$/g, '');

    // ------------------------------------------
    // SECURITY HEADERS
    // ------------------------------------------

    app.use(helmet());

    // ------------------------------------------
    // API PREFIX
    // ------------------------------------------

    if (apiPrefix) {
      app.setGlobalPrefix(apiPrefix);
    }

    // ------------------------------------------
    // CORS CONFIGURATION
    // ------------------------------------------

    const allowedOrigins = getAllowedOrigins();

    app.enableCors({
      origin: (origin, callback) => {
        // Allow requests without an Origin header,
        // such as server-to-server requests.
        if (!origin) {
          return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        }

        return callback(
          new Error('Origin not allowed by NEXORA CORS policy'),
          false,
        );
      },

      credentials: true,

      methods: [
        'GET',
        'POST',
        'PUT',
        'PATCH',
        'DELETE',
        'OPTIONS',
      ],

      allowedHeaders: [
        'Content-Type',
        'Authorization',
      ],
    });

    // ------------------------------------------
    // GLOBAL REQUEST VALIDATION
    // ------------------------------------------

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
        forbidUnknownValues: true,
      }),
    );

    // ------------------------------------------
    // GRACEFUL SHUTDOWN
    // ------------------------------------------

    app.enableShutdownHooks();

    // ------------------------------------------
    // START SERVER
    // ------------------------------------------

    await app.listen(port, '0.0.0.0');

    logger.log(`${appName} is running on port ${port}`);
    logger.log(
      `API base path: /${apiPrefix || '(root)'}`,
    );
    logger.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  } catch (error: unknown) {
    logger.error(
      'Failed to start NEXORA backend.',
      error instanceof Error ? error.stack : String(error),
    );

    process.exitCode = 1;
  }
}

void bootstrap();
