import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Product } from "./entities/product.entity";
import { ProductsController } from "./controller/products.controller";
import { ProductMapper } from "./mappers/product.mapper";
import { ProductsServiceImpl } from "./services/product.service.impl";
import { ProductService } from "./services/productService";
import { ProductRepository } from "./repositories/product.repository";
import { TypeOrmProductRepository } from "./repositories/typeorm-product.repository";

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [
    ProductMapper,
    {
      provide: ProductRepository,
      useClass: TypeOrmProductRepository,
    },
    {
      provide: ProductService,
      useClass: ProductsServiceImpl,
    },
  ],
})
export class ProductsModule { }


