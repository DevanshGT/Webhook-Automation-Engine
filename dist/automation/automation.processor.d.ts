import type { Job } from 'bull';
import { AutomationService } from './automation.service';
export declare class AutomationProcessor {
    private readonly automationService;
    private readonly logger;
    constructor(automationService: AutomationService);
    handleProcessEvent(job: Job<{
        eventId: string;
    }>): Promise<void>;
}
