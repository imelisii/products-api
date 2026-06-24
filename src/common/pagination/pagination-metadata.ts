import { ApiProperty } from "@nestjs/swagger";

export class PaginationMetadata {
    @ApiProperty({ example: 1 })
    total: number;

    @ApiProperty({ example: 1 })
    currentPage: number;

    @ApiProperty({ example: 10 })
    perPage: number;

    @ApiProperty({ example: 1 })
    lastPage: number;

}