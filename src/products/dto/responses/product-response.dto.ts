import { ApiProperty } from "@nestjs/swagger";

export class ProductResponseDto {
    @ApiProperty({ example: 1 })
    id: number
    @ApiProperty()
    nombre: string;
    @ApiProperty()
    descripcion: string;
    @ApiProperty()
    precio: number;
    @ApiProperty()
    precio_usd: number;

}