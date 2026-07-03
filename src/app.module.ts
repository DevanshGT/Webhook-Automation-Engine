import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bull';
import { WebhooksModule } from './webhooks/webhooks.module';
import { AutomationModule } from './automation/automation.module';

@Module({
  imports: [
    // Load .env first so all other modules can read env vars
    ConfigModule.forRoot({ isGlobal: true }),

    // MongoDB connection
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/webhook-engine',
    ),

    // BullMQ Redis connection — shared across all queue registrations
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379'),
      },
      // lockDuration: how long BullMQ waits before marking a job stalled.
      // If the worker crashes mid-job, after 30s the job is reclaimable.
      defaultJobOptions: {
        removeOnComplete: false,
        removeOnFail: false,
      },
    }),

    WebhooksModule,
    AutomationModule,
  ],
})
export class AppModule {}
