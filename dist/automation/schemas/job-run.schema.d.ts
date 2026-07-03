import { Document, Types } from 'mongoose';
export type JobRunDocument = JobRun & Document;
export declare class ActionResult {
    type: string;
    success: boolean;
    error?: string;
    ranAt: Date;
}
export declare class JobRun {
    tenantId: string;
    webhookEventId: Types.ObjectId;
    ruleId: Types.ObjectId;
    bullJobId: string;
    status: string;
    attempts: number;
    actionResults: ActionResult[];
    lastError?: string;
}
export declare const JobRunSchema: import("mongoose").Schema<JobRun, import("mongoose").Model<JobRun, any, any, any, any, any, JobRun>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, JobRun, Document<unknown, {}, JobRun, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<string, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    webhookEventId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    ruleId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bullJobId?: import("mongoose").SchemaDefinitionProperty<string, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    attempts?: import("mongoose").SchemaDefinitionProperty<number, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    actionResults?: import("mongoose").SchemaDefinitionProperty<ActionResult[], JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastError?: import("mongoose").SchemaDefinitionProperty<string | undefined, JobRun, Document<unknown, {}, JobRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JobRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, JobRun>;
