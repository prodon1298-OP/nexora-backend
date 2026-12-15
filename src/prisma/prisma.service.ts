
import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  /**
   * Establish the database connection during module initialization.
   */
  async onModuleInit(): Promise<void> {
    try {
      await this.$connect();

      this.logger.log('PostgreSQL database connection established.');
    } catch (error: unknown) {
      this.logger.error(
        'Unable to establish PostgreSQL database connection.',
        error instanceof Error ? error.stack : undefined,
      );

      throw error;
    }
  }

  /**
   * Gracefully disconnect from the database during shutdown.
   */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();

    this.logger.log('PostgreSQL database connection closed.');
  }
}
