import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { envs } from './config/envs';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export async function bootstrap() {
  const logger = new Logger('Products-API');
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('/api', {
    exclude: ['/health'],
  });

  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));


  const config = new DocumentBuilder()
    .setTitle('Products API')
    .setDescription('Documentación para la API de productos')
    .setVersion('1.0')
    .addApiKey(
      {
        type: 'apiKey',
        name: 'x-admin-key',
        in: 'header',
      },
      'Admin-API-Key'
    )
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, documentFactory);


  await app.listen(envs.port);
  logger.log(`Products-API is running on port ${envs.port}`);
  logger.log(`Documentación Swagger disponible en ${envs.port}/api-docs`);
}
bootstrap();
