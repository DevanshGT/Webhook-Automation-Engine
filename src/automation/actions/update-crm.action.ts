import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class UpdateCrmAction {
  private readonly logger = new Logger(UpdateCrmAction.name);

  /**
   * Simulates updating a CRM record (HubSpot, Salesforce, etc).
   * To trigger a failure for demo: pass config.forceError = true
   */
  async execute(config: Record<string, any>, payload: Record<string, any>): Promise<void> {
    if (config.forceError) {
      throw new Error(`CRM update failed: API returned 503 for entity "${config.entityType}"`);
    }

    await new Promise((r) => setTimeout(r, 80 + Math.random() * 120));

    this.logger.log(
      `[UPDATE_CRM] Entity: ${config.entityType || 'contact'} | ` +
      `Field: ${config.field || 'status'} = ${config.value || 'updated'} | ` +
      `Payload ref: ${JSON.stringify(payload).slice(0, 60)}`,
    );
  }
}
