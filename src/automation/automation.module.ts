import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bull';
import { Rule, RuleSchema } from './schemas/rule.schema';
import { JobRun, JobRunSchema } from './schemas/job-run.schema';
import { WebhookEvent, WebhookEventSchema } from '../webhooks/schemas/webhook-event.schema';
import { AutomationService } from './automation.service';
import { AutomationProcessor } from './automation.processor';
import { AutomationController } from './automation.controller';
import { NotifyAction } from './actions/notify.action';
import { UpdateCrmAction } from './actions/update-crm.action';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Rule.name, schema: RuleSchema },
      { name: JobRun.name, schema: JobRunSchema },
      // Automation needs WebhookEvent to update status & for replay
      { name: WebhookEvent.name, schema: WebhookEventSchema },
    ]),
    BullModule.registerQueue({
      name: 'automation',
      defaultJobOptions: {
        attempts: 3,
        backoff: { type: 'exponential', delay: 2000 },
        removeOnComplete: false, // keep completed jobs so UI can show them
        removeOnFail: false,     // keep failed jobs for replay
      },
    }),
  ],
  providers: [AutomationService, AutomationProcessor, NotifyAction, UpdateCrmAction],
  controllers: [AutomationController],
  exports: [AutomationService, BullModule],
})
export class AutomationModule {}
