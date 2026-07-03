import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Serve static files (our minimal UI)
  app.useStaticAssets(join(__dirname, '..', 'src', 'public'));

  // Auto-validate incoming request bodies
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Webhook Engine running on http://localhost:${port}`);
  console.log(`UI available at http://localhost:${port}/index.html`);
}
bootstrap();
