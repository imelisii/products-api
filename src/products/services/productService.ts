import { PaginationDto } from "src/common/pagination/pagination.dto";
import { Product } from "../entities/product.entity";
import { ProductsWithPaginationMetadataDto } from "../dto/products-with-pagination-metadata.dto";

export abstract class ProductService {
    abstract create(product: Product): Promise<Product>;
    abstract findAll(paginationDto?: PaginationDto): Promise<ProductsWithPaginationMetadataDto>;
    abstract findOne(id: number): Promise<Product>;
    abstract update(id: number, product: Partial<Product>): Promise<Product>;
    abstract remove(id: number): Promise<Product>;
}
