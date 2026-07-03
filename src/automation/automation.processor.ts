import { Process, Processor } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import type { Job } from 'bull';
import { AutomationService } from './automation.service';

@Processor('automation')
export class AutomationProcessor {
  private readonly logger = new Logger(AutomationProcessor.name);

  constructor(private readonly automationService: AutomationService) {}

  @Process('process-event')
  async handleProcessEvent(job: Job<{ eventId: string }>): Promise<void> {
    // To verify crash recovery, we can simulate a crash by uncommenting the following line:
    // await new Promise(r => setTimeout(r, 15000))
    this.logger.log(
      `Processing job ${job.id} for event ${job.data.eventId} (attempt ${job.attemptsMade + 1})`
    );
    try {
      await this.automationService.processEvent(
        job.data.eventId,
        String(job.id),
        job.attemptsMade,
      );
      this.logger.log(`Job ${job.id} completed`);
    } catch (err) {
      this.logger.error(`Job ${job.id} failed: ${(err as Error).message}`);
      throw err;
    }
  }
}
