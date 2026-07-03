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
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobRunSchema = exports.JobRun = exports.ActionResult = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
class ActionResult {
    type;
    success;
    error;
    ranAt;
}
exports.ActionResult = ActionResult;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], ActionResult.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Boolean)
], ActionResult.prototype, "success", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ActionResult.prototype, "error", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => new Date() }),
    __metadata("design:type", Date)
], ActionResult.prototype, "ranAt", void 0);
let JobRun = class JobRun {
    tenantId;
    webhookEventId;
    ruleId;
    bullJobId;
    status;
    attempts;
    actionResults;
    lastError;
};
exports.JobRun = JobRun;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], JobRun.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'WebhookEvent', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], JobRun.prototype, "webhookEventId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Rule', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], JobRun.prototype, "ruleId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], JobRun.prototype, "bullJobId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: ['processing', 'succeeded', 'failed'],
        default: 'processing',
    }),
    __metadata("design:type", String)
], JobRun.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], JobRun.prototype, "attempts", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], default: [] }),
    __metadata("design:type", Array)
], JobRun.prototype, "actionResults", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], JobRun.prototype, "lastError", void 0);
exports.JobRun = JobRun = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], JobRun);
exports.JobRunSchema = mongoose_1.SchemaFactory.createForClass(JobRun);
//# sourceMappingURL=job-run.schema.js.map