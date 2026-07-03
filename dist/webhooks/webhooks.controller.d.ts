import type { Request } from 'express';
import { WebhooksService } from './webhooks.service';
export declare class WebhooksController {
    private readonly webhooksService;
    constructor(webhooksService: WebhooksService);
    receive(tenantId: string, source: string, body: Record<string, any>, req: Request, shopifySignature: string, genericSignature: string): Promise<{
        status: string;
        eventId: import("mongoose").Types.ObjectId;
        note?: undefined;
    } | {
        status: string;
        note: string;
        eventId?: undefined;
    }>;
    getEvents(tenantId: string, limit?: string): Promise<(import("./schemas/webhook-event.schema").WebhookEvent & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
}
