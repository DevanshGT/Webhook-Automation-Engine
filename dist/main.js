"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const path_1 = require("path");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useStaticAssets((0, path_1.join)(__dirname, '..', 'src', 'public'));
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true }));
    app.enableCors();
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`Webhook Engine running on http://localhost:${port}`);
    console.log(`UI available at http://localhost:${port}/index.html`);
}
bootstrap();
//# sourceMappingURL=main.js.map