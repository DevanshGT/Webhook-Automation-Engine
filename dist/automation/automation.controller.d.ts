import type { Queue } from 'bull';
import { AutomationService } from './automation.service';
export declare class AutomationController {
    private readonly automationService;
    private readonly queue;
    constructor(automationService: AutomationService, queue: Queue);
    createRule(tenantId: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/rule.schema").RuleDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/rule.schema").Rule & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getRules(tenantId: string): Promise<(import("./schemas/rule.schema").Rule & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getJobRuns(tenantId: string, limit?: string): Promise<(import("./schemas/job-run.schema").JobRun & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getJobRun(tenantId: string, id: string): Promise<import("./schemas/job-run.schema").JobRun & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    replay(tenantId: string, id: string): Promise<{
        status: string;
        eventId: any;
    }>;
}
