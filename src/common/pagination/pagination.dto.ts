import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsPositive, Min } from "class-validator";
import { Type } from "class-transformer";

export class PaginationDto {
    @IsOptional()
    @Min(1, { message: "El limite debe ser mayor o igual a 1" })
    @ApiProperty({ required: false })
    @Type(() => Number)
    limit?: number;

    @IsPositive()
    @IsOptional()
    @ApiProperty({ required: false })
    @Type(() => Number)
    page?: number

}