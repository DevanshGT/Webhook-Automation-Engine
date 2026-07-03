"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomationModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const bull_1 = require("@nestjs/bull");
const rule_schema_1 = require("./schemas/rule.schema");
const job_run_schema_1 = require("./schemas/job-run.schema");
const webhook_event_schema_1 = require("../webhooks/schemas/webhook-event.schema");
const automation_service_1 = require("./automation.service");
const automation_processor_1 = require("./automation.processor");
const automation_controller_1 = require("./automation.controller");
const notify_action_1 = require("./actions/notify.action");
const update_crm_action_1 = require("./actions/update-crm.action");
let AutomationModule = class AutomationModule {
};
exports.AutomationModule = AutomationModule;
exports.AutomationModule = AutomationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: rule_schema_1.Rule.name, schema: rule_schema_1.RuleSchema },
                { name: job_run_schema_1.JobRun.name, schema: job_run_schema_1.JobRunSchema },
                { name: webhook_event_schema_1.WebhookEvent.name, schema: webhook_event_schema_1.WebhookEventSchema },
            ]),
            bull_1.BullModule.registerQueue({
                name: 'automation',
                defaultJobOptions: {
                    attempts: 3,
                    backoff: { type: 'exponential', delay: 2000 },
                    removeOnComplete: false,
                    removeOnFail: false,
                },
            }),
        ],
        providers: [automation_service_1.AutomationService, automation_processor_1.AutomationProcessor, notify_action_1.NotifyAction, update_crm_action_1.UpdateCrmAction],
        controllers: [automation_controller_1.AutomationController],
        exports: [automation_service_1.AutomationService, bull_1.BullModule],
    })
], AutomationModule);
//# sourceMappingURL=automation.module.js.map