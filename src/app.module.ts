
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { HealthController } from './health/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,

      envFilePath: '.env',

      cache: true,

      expandVariables: true,

      ignoreEnvFile: false,
    }),
  ],

  controllers: [HealthController],
})
export class AppModule {}
