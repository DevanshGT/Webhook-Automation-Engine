import { Document } from 'mongoose';
export type RuleDocument = Rule & Document;
export declare class Condition {
    field: string;
    operator: string;
    value: any;
}
export declare class Action {
    type: string;
    config: Record<string, any>;
}
export declare class Rule {
    tenantId: string;
    name: string;
    source: string;
    eventType: string;
    conditions: Condition[];
    actions: Action[];
    active: boolean;
}
export declare const RuleSchema: import("mongoose").Schema<Rule, import("mongoose").Model<Rule, any, any, any, any, any, Rule>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Rule, Document<unknown, {}, Rule, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<string, Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    source?: import("mongoose").SchemaDefinitionProperty<string, Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    eventType?: import("mongoose").SchemaDefinitionProperty<string, Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    conditions?: import("mongoose").SchemaDefinitionProperty<Condition[], Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    actions?: import("mongoose").SchemaDefinitionProperty<Action[], Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    active?: import("mongoose").SchemaDefinitionProperty<boolean, Rule, Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Rule>;
