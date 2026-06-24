import { PaginationMetadata } from "src/common/pagination/pagination-metadata";
import { ProductResponseDto } from "./product-response.dto";
import { ApiProperty } from "@nestjs/swagger";

export class ProductResponseWhitMetadataDto {
    @ApiProperty({ type: [ProductResponseDto] })
    products: ProductResponseDto[];

    @ApiProperty({ type: PaginationMetadata })
    metadata: PaginationMetadata
}