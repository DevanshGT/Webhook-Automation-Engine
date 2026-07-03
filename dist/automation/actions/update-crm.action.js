"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var UpdateCrmAction_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCrmAction = void 0;
const common_1 = require("@nestjs/common");
let UpdateCrmAction = UpdateCrmAction_1 = class UpdateCrmAction {
    logger = new common_1.Logger(UpdateCrmAction_1.name);
    async execute(config, payload) {
        if (config.forceError) {
            throw new Error(`CRM update failed: API returned 503 for entity "${config.entityType}"`);
        }
        await new Promise((r) => setTimeout(r, 80 + Math.random() * 120));
        this.logger.log(`[UPDATE_CRM] Entity: ${config.entityType || 'contact'} | ` +
            `Field: ${config.field || 'status'} = ${config.value || 'updated'} | ` +
            `Payload ref: ${JSON.stringify(payload).slice(0, 60)}`);
    }
};
exports.UpdateCrmAction = UpdateCrmAction;
exports.UpdateCrmAction = UpdateCrmAction = UpdateCrmAction_1 = __decorate([
    (0, common_1.Injectable)()
], UpdateCrmAction);
//# sourceMappingURL=update-crm.action.js.map