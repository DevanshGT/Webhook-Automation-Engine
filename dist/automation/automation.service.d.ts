import { Model, Types } from 'mongoose';
import { Rule, RuleDocument } from './schemas/rule.schema';
import { JobRun, JobRunDocument } from './schemas/job-run.schema';
import { WebhookEventDocument } from '../webhooks/schemas/webhook-event.schema';
import { NotifyAction } from './actions/notify.action';
import { UpdateCrmAction } from './actions/update-crm.action';
export declare class AutomationService {
    private ruleModel;
    private jobRunModel;
    private webhookEventModel;
    private notifyAction;
    private updateCrmAction;
    private readonly logger;
    constructor(ruleModel: Model<RuleDocument>, jobRunModel: Model<JobRunDocument>, webhookEventModel: Model<WebhookEventDocument>, notifyAction: NotifyAction, updateCrmAction: UpdateCrmAction);
    processEvent(eventId: string, bullJobId: string, attemptsMade: number): Promise<void>;
    private evaluateConditions;
    private getNestedValue;
    private dispatchActions;
    private executeAction;
    createRule(tenantId: string, dto: any): Promise<import("mongoose").Document<unknown, {}, RuleDocument, {}, import("mongoose").DefaultSchemaOptions> & Rule & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getRules(tenantId: string): Promise<(Rule & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getJobRuns(tenantId: string, limit?: number): Promise<(JobRun & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getJobRun(tenantId: string, id: string): Promise<(JobRun & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    resetEventForReplay(eventId: string, tenantId: string): Promise<void>;
}
