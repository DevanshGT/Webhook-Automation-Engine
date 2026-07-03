"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AutomationProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomationProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const common_1 = require("@nestjs/common");
const automation_service_1 = require("./automation.service");
let AutomationProcessor = AutomationProcessor_1 = class AutomationProcessor {
    automationService;
    logger = new common_1.Logger(AutomationProcessor_1.name);
    constructor(automationService) {
        this.automationService = automationService;
    }
    async handleProcessEvent(job) {
        this.logger.log(`Processing job ${job.id} for event ${job.data.eventId} (attempt ${job.attemptsMade + 1})`);
        try {
            await this.automationService.processEvent(job.data.eventId, String(job.id), job.attemptsMade);
            this.logger.log(`Job ${job.id} completed`);
        }
        catch (err) {
            this.logger.error(`Job ${job.id} failed: ${err.message}`);
            throw err;
        }
    }
};
exports.AutomationProcessor = AutomationProcessor;
__decorate([
    (0, bull_1.Process)('process-event'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AutomationProcessor.prototype, "handleProcessEvent", null);
exports.AutomationProcessor = AutomationProcessor = AutomationProcessor_1 = __decorate([
    (0, bull_1.Processor)('automation'),
    __metadata("design:paramtypes", [automation_service_1.AutomationService])
], AutomationProcessor);
//# sourceMappingURL=automation.processor.js.map