"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var NotifyAction_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotifyAction = void 0;
const common_1 = require("@nestjs/common");
let NotifyAction = NotifyAction_1 = class NotifyAction {
    logger = new common_1.Logger(NotifyAction_1.name);
    async execute(config, payload) {
        if (config.forceError) {
            throw new Error(`Notification failed: channel "${config.channel}" is unreachable`);
        }
        await new Promise((r) => setTimeout(r, 50 + Math.random() * 100));
        this.logger.log(`[NOTIFY] Channel: ${config.channel || 'default'} | ` +
            `Message: Event triggered for ${JSON.stringify(payload).slice(0, 80)}...`);
    }
};
exports.NotifyAction = NotifyAction;
exports.NotifyAction = NotifyAction = NotifyAction_1 = __decorate([
    (0, common_1.Injectable)()
], NotifyAction);
//# sourceMappingURL=notify.action.js.map