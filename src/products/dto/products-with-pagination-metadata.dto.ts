import { Product } from "../entities/product.entity";
import { PaginationMetadata } from "src/common/pagination/pagination-metadata";

export class ProductsWithPaginationMetadataDto {
    products: Product[];
    metadata: PaginationMetadata
}