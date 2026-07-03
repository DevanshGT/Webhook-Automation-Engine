import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RuleDocument = Rule & Document;

// A single condition: e.g. { field: 'payload.amount', operator: 'gt', value: 500 }
export class Condition {
  @Prop({ required: true })
  field: string;

  @Prop({ required: true, enum: ['eq', 'gt', 'lt', 'contains'] })
  operator: string;

  @Prop({ required: true, type: Object })
  value: any;
}

// A single action: e.g. { type: 'notify', config: { channel: 'sales-team' } }
export class Action {
  @Prop({ required: true, enum: ['notify', 'update_crm'] })
  type: string;

  @Prop({ type: Object, default: {} })
  config: Record<string, any>;
}

@Schema({ timestamps: true })
export class Rule {
  @Prop({ required: true, index: true })
  tenantId: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  source: string; // which platform: 'shopify', 'stripe', 'custom'

  @Prop({ required: true })
  eventType: string; // which event: 'order.created'

  @Prop({ type: [Object], default: [] })
  conditions: Condition[];

  @Prop({ type: [Object], required: true })
  actions: Action[];

  @Prop({ default: true })
  active: boolean;
}

export const RuleSchema = SchemaFactory.createForClass(Rule);
