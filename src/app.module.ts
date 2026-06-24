import { Module } from '@nestjs/common';
import { envs } from './config/envs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Product } from './products/entities/product.entity';
import { ProductsModule } from './products/products.module';
import { HealthController } from './health/health.controller';
import { TerminusModule } from '@nestjs/terminus';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: envs.databaseHost,
      port: envs.databasePort,
      username: envs.databaseUser,
      password: envs.databasePassword,
      database: envs.databaseName,
      entities: [Product],
      migrations: ['dist/migrations/*.js'],
      migrationsRun: true,
      synchronize: false,
      migrationsTableName: "migrations"
    }),
    ProductsModule,
    TerminusModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule { }
