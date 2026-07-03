import { Model } from 'mongoose';
import type { Queue } from 'bull';
import { WebhookEvent, WebhookEventDocument } from './schemas/webhook-event.schema';
export declare class WebhooksService {
    private webhookEventModel;
    private readonly queue;
    private readonly logger;
    constructor(webhookEventModel: Model<WebhookEventDocument>, queue: Queue);
    receive(tenantId: string, source: string, body: Record<string, any>, rawBody: Buffer, signature: string, secret: string): Promise<{
        status: string;
        eventId: import("mongoose").Types.ObjectId;
        note?: undefined;
    } | {
        status: string;
        note: string;
        eventId?: undefined;
    }>;
    getEvents(tenantId: string, limit?: number): Promise<(WebhookEvent & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    private verifySignature;
    private extractEventId;
    private extractEventType;
}
