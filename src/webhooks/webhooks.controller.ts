import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Headers,
  Req,
  Query,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { WebhooksService } from './webhooks.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';

@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post(':tenantId/:source')
  async receive(
    @Param('tenantId') tenantId: string,
    @Param('source') source: string,
    @Body() body: Record<string, any>,
    @Req() req: Request,
    @Headers('x-shopify-hmac-sha256') shopifySignature: string,
    @Headers('x-webhook-signature') genericSignature: string,
  ) {
    const signature = shopifySignature || genericSignature || '';
    const rawBody = (req as any).rawBody || Buffer.from(JSON.stringify(body));
    const secret = process.env.WEBHOOK_SECRET || '';
    return this.webhooksService.receive(tenantId, source, body, rawBody, signature, secret);
  }

  @Get()
  @UseGuards(TenantGuard)
  getEvents(@TenantId() tenantId: string, @Query('limit') limit?: string) {
    return this.webhooksService.getEvents(tenantId, limit ? parseInt(limit) : 50);
  }
}
