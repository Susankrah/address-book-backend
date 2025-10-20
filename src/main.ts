import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 🔹 Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Address Book API')
    .setDescription('Simple API built with NestJS, TypeScript & PostgreSQL')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3001);
  console.log('🚀 Server running on http://localhost:3001');
  console.log('📘 Swagger docs available at http://localhost:3001/api');
}
bootstrap();
