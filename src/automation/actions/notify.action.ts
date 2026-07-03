import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotifyAction {
  private readonly logger = new Logger(NotifyAction.name);

  /**
   * Simulates sending a notification (Slack/email/webhook).
   * In production: call Slack API, SendGrid, etc.
   * To trigger a failure for demo: pass config.forceError = true
   */
  async execute(config: Record<string, any>, payload: Record<string, any>): Promise<void> {
    // Simulate a failure when forceError is set on the action config
    if (config.forceError) {
      throw new Error(`Notification failed: channel "${config.channel}" is unreachable`);
    }

    // Simulate network delay (50-150ms)
    await new Promise((r) => setTimeout(r, 50 + Math.random() * 100));

    this.logger.log(
      `[NOTIFY] Channel: ${config.channel || 'default'} | ` +
      `Message: Event triggered for ${JSON.stringify(payload).slice(0, 80)}...`,
    );
  }
}
