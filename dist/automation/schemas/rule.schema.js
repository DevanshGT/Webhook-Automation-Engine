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
exports.RuleSchema = exports.Rule = exports.Action = exports.Condition = void 0;
const mongoose_1 = require("@nestjs/mongoose");
class Condition {
    field;
    operator;
    value;
}
exports.Condition = Condition;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Condition.prototype, "field", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['eq', 'gt', 'lt', 'contains'] }),
    __metadata("design:type", String)
], Condition.prototype, "operator", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Object }),
    __metadata("design:type", Object)
], Condition.prototype, "value", void 0);
class Action {
    type;
    config;
}
exports.Action = Action;
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['notify', 'update_crm'] }),
    __metadata("design:type", String)
], Action.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], Action.prototype, "config", void 0);
let Rule = class Rule {
    tenantId;
    name;
    source;
    eventType;
    conditions;
    actions;
    active;
};
exports.Rule = Rule;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Rule.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Rule.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Rule.prototype, "source", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Rule.prototype, "eventType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], default: [] }),
    __metadata("design:type", Array)
], Rule.prototype, "conditions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], required: true }),
    __metadata("design:type", Array)
], Rule.prototype, "actions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], Rule.prototype, "active", void 0);
exports.Rule = Rule = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Rule);
exports.RuleSchema = mongoose_1.SchemaFactory.createForClass(Rule);
//# sourceMappingURL=rule.schema.js.map