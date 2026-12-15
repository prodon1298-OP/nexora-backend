import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

interface HealthResponse {
  success: boolean;
  status: 'healthy';
  service: string;
  timestamp: string;
}

@Controller('health')
export class HealthController {
  @Get()
  @HttpCode(HttpStatus.OK)
  getHealth(): HealthResponse {
    return {
      success: true,
      status: 'healthy',
      service: 'NEXORA API',
      timestamp: new Date().toISOString(),
    };
  }
}