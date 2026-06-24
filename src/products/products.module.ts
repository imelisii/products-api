import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Product } from "./entities/product.entity";
import { ProductsController } from "./controller/products.controller";
import { ProductMapper } from "./mappers/product.mapper";
import { TypeOrmProductsService } from "./services/typeormService";
import { ProductService } from "./services/productService";


@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductMapper, {
    provide: ProductService,
    useClass: TypeOrmProductsService
  }],
})
export class ProductsModule { }
