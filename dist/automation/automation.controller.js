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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomationController = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const tenant_guard_1 = require("../common/guards/tenant.guard");
const tenant_decorator_1 = require("../common/decorators/tenant.decorator");
const automation_service_1 = require("./automation.service");
let AutomationController = class AutomationController {
    automationService;
    queue;
    constructor(automationService, queue) {
        this.automationService = automationService;
        this.queue = queue;
    }
    createRule(tenantId, body) {
        return this.automationService.createRule(tenantId, body);
    }
    getRules(tenantId) {
        return this.automationService.getRules(tenantId);
    }
    getJobRuns(tenantId, limit) {
        return this.automationService.getJobRuns(tenantId, limit ? parseInt(limit) : 50);
    }
    async getJobRun(tenantId, id) {
        const run = await this.automationService.getJobRun(tenantId, id);
        if (!run)
            throw new common_1.NotFoundException('Job run not found');
        return run;
    }
    async replay(tenantId, id) {
        const run = await this.automationService.getJobRun(tenantId, id);
        if (!run)
            throw new common_1.NotFoundException('Job run not found');
        const eventId = run.webhookEventId?._id?.toString()
            || run.webhookEventId.toString();
        await this.automationService.resetEventForReplay(eventId, tenantId);
        await this.queue.add('process-event', { eventId }, {
            jobId: `replay-${id}-${Date.now()}`,
            attempts: 3,
            backoff: { type: 'exponential', delay: 2000 },
        });
        return { status: 'requeued', eventId };
    }
};
exports.AutomationController = AutomationController;
__decorate([
    (0, common_1.Post)('rules'),
    __param(0, (0, tenant_decorator_1.TenantId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AutomationController.prototype, "createRule", null);
__decorate([
    (0, common_1.Get)('rules'),
    __param(0, (0, tenant_decorator_1.TenantId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AutomationController.prototype, "getRules", null);
__decorate([
    (0, common_1.Get)('job-runs'),
    __param(0, (0, tenant_decorator_1.TenantId)()),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AutomationController.prototype, "getJobRuns", null);
__decorate([
    (0, common_1.Get)('job-runs/:id'),
    __param(0, (0, tenant_decorator_1.TenantId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AutomationController.prototype, "getJobRun", null);
__decorate([
    (0, common_1.Post)('job-runs/:id/replay'),
    __param(0, (0, tenant_decorator_1.TenantId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AutomationController.prototype, "replay", null);
exports.AutomationController = AutomationController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UseGuards)(tenant_guard_1.TenantGuard),
    __param(1, (0, bull_1.InjectQueue)('automation')),
    __metadata("design:paramtypes", [automation_service_1.AutomationService, Object])
], AutomationController);
//# sourceMappingURL=automation.controller.js.map