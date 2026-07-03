import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type JobRunDocument = JobRun & Document;

export class ActionResult {
  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  success: boolean;

  @Prop()
  error?: string;

  @Prop({ default: () => new Date() })
  ranAt: Date;
}

/**
 * JobRun — one record per rule match per event.
 * Separate from WebhookEvent intentionally:
 *   WebhookEvent = immutable inbound record (dedup key lives here)
 *   JobRun = mutable execution record (status, retries, action results)
 * This lets you replay a job without touching the original event.
 */
@Schema({ timestamps: true })
export class JobRun {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ type: Types.ObjectId, ref: 'WebhookEvent', required: true })
  webhookEventId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Rule', required: true })
  ruleId: Types.ObjectId;

  @Prop()
  bullJobId: string; // BullMQ's internal job ID for cross-referencing

  @Prop({
    type: String,
    enum: ['processing', 'succeeded', 'failed'],
    default: 'processing',
  })
  status: string;

  @Prop({ default: 0 })
  attempts: number;

  @Prop({ type: [Object], default: [] })
  actionResults: ActionResult[];

  @Prop()
  lastError?: string;
}

export const JobRunSchema = SchemaFactory.createForClass(JobRun);
