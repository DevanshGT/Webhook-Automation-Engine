import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebhookEventDocument = WebhookEvent & Document;

@Schema({ timestamps: true })
export class WebhookEvent {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true })
  source: string; // 'shopify' | 'stripe' | 'custom'

  @Prop({ required: true })
  eventType: string; // 'order.created' | 'payment.failed' etc

  @Prop({ required: true })
  externalEventId: string; // platform's own unique ID — key for dedup

  @Prop({ type: Object, required: true })
  rawPayload: Record<string, any>;

  @Prop({
    type: String,
    enum: ['pending', 'queued', 'processed', 'failed'],
    default: 'pending',
  })
  status: string;
}

export const WebhookEventSchema = SchemaFactory.createForClass(WebhookEvent);

/**
 * THE DEDUP INDEX — this is the most important index in the system.
 * If the same platform sends us the same event twice (which they always do),
 * MongoDB will throw E11000 on the second insert. We catch that and
 * return 200 immediately without re-queuing. Zero double-processing.
 */
WebhookEventSchema.index(
  { tenantId: 1, source: 1, externalEventId: 1 },
  { unique: true },
);
