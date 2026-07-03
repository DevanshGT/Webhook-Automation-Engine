"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AutomationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomationService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rule_schema_1 = require("./schemas/rule.schema");
const job_run_schema_1 = require("./schemas/job-run.schema");
const webhook_event_schema_1 = require("../webhooks/schemas/webhook-event.schema");
const notify_action_1 = require("./actions/notify.action");
const update_crm_action_1 = require("./actions/update-crm.action");
let AutomationService = AutomationService_1 = class AutomationService {
    ruleModel;
    jobRunModel;
    webhookEventModel;
    notifyAction;
    updateCrmAction;
    logger = new common_1.Logger(AutomationService_1.name);
    constructor(ruleModel, jobRunModel, webhookEventModel, notifyAction, updateCrmAction) {
        this.ruleModel = ruleModel;
        this.jobRunModel = jobRunModel;
        this.webhookEventModel = webhookEventModel;
        this.notifyAction = notifyAction;
        this.updateCrmAction = updateCrmAction;
    }
    async processEvent(eventId, bullJobId, attemptsMade) {
        const event = await this.webhookEventModel.findById(eventId);
        if (!event)
            throw new Error(`Event ${eventId} not found`);
        if (event.status === 'processed') {
            this.logger.warn(`Event ${eventId} already processed — skipping`);
            return;
        }
        const rules = await this.ruleModel.find({
            tenantId: event.tenantId,
            source: event.source,
            eventType: event.eventType,
            active: true,
        });
        this.logger.log(`Found ${rules.length} rule(s) for event ${eventId}`);
        for (const rule of rules) {
            if (!this.evaluateConditions(rule.conditions, event.rawPayload)) {
                this.logger.log(`Rule "${rule.name}" conditions did not match — skipping`);
                continue;
            }
            const jobRun = await this.jobRunModel.create({
                tenantId: event.tenantId,
                webhookEventId: new mongoose_2.Types.ObjectId(eventId),
                ruleId: rule._id,
                bullJobId,
                status: 'processing',
                attempts: attemptsMade,
            });
            try {
                await this.dispatchActions(rule.actions, event.rawPayload, jobRun._id.toString());
                await this.jobRunModel.updateOne({ _id: jobRun._id }, { status: 'succeeded' });
            }
            catch (err) {
                await this.jobRunModel.updateOne({ _id: jobRun._id }, { status: 'failed', lastError: err.message });
                throw err;
            }
        }
        await this.webhookEventModel.updateOne({ _id: event._id }, { status: 'processed' });
    }
    evaluateConditions(conditions, payload) {
        if (!conditions || conditions.length === 0)
            return true;
        return conditions.every((condition) => {
            const value = this.getNestedValue(payload, condition.field);
            switch (condition.operator) {
                case 'eq': return value == condition.value;
                case 'gt': return Number(value) > Number(condition.value);
                case 'lt': return Number(value) < Number(condition.value);
                case 'contains': return String(value).includes(String(condition.value));
                default: return false;
            }
        });
    }
    getNestedValue(obj, path) {
        return path.split('.').reduce((curr, key) => curr?.[key], obj);
    }
    async dispatchActions(actions, payload, jobRunId) {
        const results = [];
        for (const action of actions) {
            try {
                await this.executeAction(action.type, action.config, payload);
                results.push({ type: action.type, success: true, ranAt: new Date() });
            }
            catch (err) {
                results.push({ type: action.type, success: false, error: err.message, ranAt: new Date() });
                await this.jobRunModel.updateOne({ _id: jobRunId }, { actionResults: results });
                throw err;
            }
        }
        await this.jobRunModel.updateOne({ _id: jobRunId }, { actionResults: results });
    }
    async executeAction(type, config, payload) {
        switch (type) {
            case 'notify': return this.notifyAction.execute(config, payload);
            case 'update_crm': return this.updateCrmAction.execute(config, payload);
            default: throw new Error(`Unknown action type: ${type}`);
        }
    }
    async createRule(tenantId, dto) {
        return this.ruleModel.create({ ...dto, tenantId });
    }
    async getRules(tenantId) {
        return this.ruleModel.find({ tenantId }).lean();
    }
    async getJobRuns(tenantId, limit = 50) {
        return this.jobRunModel
            .find({ tenantId })
            .sort({ createdAt: -1 })
            .limit(limit)
            .populate('webhookEventId')
            .populate('ruleId', 'name')
            .lean();
    }
    async getJobRun(tenantId, id) {
        return this.jobRunModel
            .findOne({ _id: id, tenantId })
            .populate('webhookEventId')
            .populate('ruleId')
            .lean();
    }
    async resetEventForReplay(eventId, tenantId) {
        await this.webhookEventModel.updateOne({ _id: eventId, tenantId }, { status: 'pending' });
    }
};
exports.AutomationService = AutomationService;
exports.AutomationService = AutomationService = AutomationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(rule_schema_1.Rule.name)),
    __param(1, (0, mongoose_1.InjectModel)(job_run_schema_1.JobRun.name)),
    __param(2, (0, mongoose_1.InjectModel)(webhook_event_schema_1.WebhookEvent.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        notify_action_1.NotifyAction,
        update_crm_action_1.UpdateCrmAction])
], AutomationService);
//# sourceMappingURL=automation.service.js.map