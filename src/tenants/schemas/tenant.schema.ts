import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TenantDocument = Tenant & Document;

@Schema({ timestamps: true })
export class Tenant {
  @Prop({ required: true, unique: true })
  slug: string; // e.g. "alpha-company" — used as tenantId in headers

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  webhookSecret: string; // per-tenant secret for HMAC signature verification
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);
