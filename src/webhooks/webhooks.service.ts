import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { InjectQueue } from '@nestjs/bull';
import { Model } from 'mongoose';
import type { Queue } from 'bull';
import * as crypto from 'crypto';
import { WebhookEvent, WebhookEventDocument } from './schemas/webhook-event.schema';

@Injectable()
export class WebhooksService {
  private readonly logger = new Logger(WebhooksService.name);

  constructor(
    @InjectModel(WebhookEvent.name) private webhookEventModel: Model<WebhookEventDocument>,
    @InjectQueue('automation') private readonly queue: Queue,
  ) {}

  async receive(
    tenantId: string,
    source: string,
    body: Record<string, any>,
    rawBody: Buffer,
    signature: string,
    secret: string,
  ) {
    this.verifySignature(rawBody, signature, secret, source);

    const externalEventId = this.extractEventId(source, body);
    const eventType = this.extractEventType(source, body);

    this.logger.log(`Received ${source}/${eventType} [${externalEventId}] for tenant ${tenantId}`);

    try {
      const event = await this.webhookEventModel.create({
        tenantId,
        source,
        eventType,
        externalEventId,
        rawPayload: body,
        status: 'pending',
      });

      await this.queue.add(
        'process-event',
        { eventId: event._id.toString() },
        {
          jobId: `${tenantId}-${source}-${externalEventId}`,
          attempts: 3,
          backoff: { type: 'exponential', delay: 2000 },
        },
      );

      await this.webhookEventModel.updateOne({ _id: event._id }, { status: 'queued' });

      this.logger.log(`Event ${event._id} queued successfully`);
      return { status: 'accepted', eventId: event._id };

    } catch (err: any) {
      if (err.code === 11000) {
        this.logger.warn(`Duplicate event ${externalEventId} — returning 200 without reprocessing`);
        return { status: 'accepted', note: 'duplicate — already processed' };
      }
      throw err;
    }
  }

  async getEvents(tenantId: string, limit = 50) {
    return this.webhookEventModel
      .find({ tenantId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
  }

  private verifySignature(rawBody: Buffer, signature: string, secret: string, source: string): void {
    if (!secret || !signature) return;

    let expectedSig: string;
    if (source === 'shopify') {
      expectedSig = crypto.createHmac('sha256', secret).update(rawBody).digest('base64');
      const sigBuffer = Buffer.from(signature, 'base64');
      const expectedBuffer = Buffer.from(expectedSig, 'base64');
      if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
        throw new BadRequestException('Invalid webhook signature');
      }
    } else {
      expectedSig = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
      if (signature !== expectedSig) {
        throw new BadRequestException('Invalid webhook signature');
      }
    }
  }

  private extractEventId(source: string, body: Record<string, any>): string {
    switch (source) {
      case 'shopify': return body.id?.toString() || `shopify-${Date.now()}`;
      case 'stripe': return body.id || `stripe-${Date.now()}`;
      default: return body.eventId || body.id?.toString() || `${source}-${Date.now()}-${Math.random()}`;
    }
  }

  private extractEventType(source: string, body: Record<string, any>): string {
    switch (source) {
      case 'shopify': return body.eventType || 'order.created';
      case 'stripe': return body.type || 'payment.event';
      default: return body.eventType || 'generic.event';
    }
  }
}
