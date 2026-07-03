import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { AutomationService } from './automation.service';

@Controller()
@UseGuards(TenantGuard)
export class AutomationController {
  constructor(
    private readonly automationService: AutomationService,
    @InjectQueue('automation') private readonly queue: Queue,
  ) {}

  @Post('rules')
  createRule(@TenantId() tenantId: string, @Body() body: any) {
    return this.automationService.createRule(tenantId, body);
  }

  @Get('rules')
  getRules(@TenantId() tenantId: string) {
    return this.automationService.getRules(tenantId);
  }

  @Get('job-runs')
  getJobRuns(@TenantId() tenantId: string, @Query('limit') limit?: string) {
    return this.automationService.getJobRuns(tenantId, limit ? parseInt(limit) : 50);
  }

  @Get('job-runs/:id')
  async getJobRun(@TenantId() tenantId: string, @Param('id') id: string) {
    const run = await this.automationService.getJobRun(tenantId, id);
    if (!run) throw new NotFoundException('Job run not found');
    return run;
  }

  @Post('job-runs/:id/replay')
  async replay(@TenantId() tenantId: string, @Param('id') id: string) {
    const run = await this.automationService.getJobRun(tenantId, id);
    if (!run) throw new NotFoundException('Job run not found');

    const eventId = (run.webhookEventId as any)?._id?.toString()
      || run.webhookEventId.toString();

    await this.automationService.resetEventForReplay(eventId, tenantId);

    await this.queue.add(
      'process-event',
      { eventId },
      {
        jobId: `replay-${id}-${Date.now()}`,
        attempts: 3,
        backoff: { type: 'exponential', delay: 2000 },
      },
    );

    return { status: 'requeued', eventId };
  }
}
