"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var WebhooksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhooksService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const bull_1 = require("@nestjs/bull");
const mongoose_2 = require("mongoose");
const crypto = __importStar(require("crypto"));
const webhook_event_schema_1 = require("./schemas/webhook-event.schema");
let WebhooksService = WebhooksService_1 = class WebhooksService {
    webhookEventModel;
    queue;
    logger = new common_1.Logger(WebhooksService_1.name);
    constructor(webhookEventModel, queue) {
        this.webhookEventModel = webhookEventModel;
        this.queue = queue;
    }
    async receive(tenantId, source, body, rawBody, signature, secret) {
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
            await this.queue.add('process-event', { eventId: event._id.toString() }, {
                jobId: `${tenantId}-${source}-${externalEventId}`,
                attempts: 3,
                backoff: { type: 'exponential', delay: 2000 },
            });
            await this.webhookEventModel.updateOne({ _id: event._id }, { status: 'queued' });
            this.logger.log(`Event ${event._id} queued successfully`);
            return { status: 'accepted', eventId: event._id };
        }
        catch (err) {
            if (err.code === 11000) {
                this.logger.warn(`Duplicate event ${externalEventId} — returning 200 without reprocessing`);
                return { status: 'accepted', note: 'duplicate — already processed' };
            }
            throw err;
        }
    }
    async getEvents(tenantId, limit = 50) {
        return this.webhookEventModel
            .find({ tenantId })
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean();
    }
    verifySignature(rawBody, signature, secret, source) {
        if (!secret || !signature)
            return;
        let expectedSig;
        if (source === 'shopify') {
            expectedSig = crypto.createHmac('sha256', secret).update(rawBody).digest('base64');
            const sigBuffer = Buffer.from(signature, 'base64');
            const expectedBuffer = Buffer.from(expectedSig, 'base64');
            if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
                throw new common_1.BadRequestException('Invalid webhook signature');
            }
        }
        else {
            expectedSig = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
            if (signature !== expectedSig) {
                throw new common_1.BadRequestException('Invalid webhook signature');
            }
        }
    }
    extractEventId(source, body) {
        switch (source) {
            case 'shopify': return body.id?.toString() || `shopify-${Date.now()}`;
            case 'stripe': return body.id || `stripe-${Date.now()}`;
            default: return body.eventId || body.id?.toString() || `${source}-${Date.now()}-${Math.random()}`;
        }
    }
    extractEventType(source, body) {
        switch (source) {
            case 'shopify': return body.eventType || 'order.created';
            case 'stripe': return body.type || 'payment.event';
            default: return body.eventType || 'generic.event';
        }
    }
};
exports.WebhooksService = WebhooksService;
exports.WebhooksService = WebhooksService = WebhooksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(webhook_event_schema_1.WebhookEvent.name)),
    __param(1, (0, bull_1.InjectQueue)('automation')),
    __metadata("design:paramtypes", [mongoose_2.Model, Object])
], WebhooksService);
//# sourceMappingURL=webhooks.service.js.map