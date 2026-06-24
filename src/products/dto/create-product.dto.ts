import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, MaxLength, Min, MinLength } from "class-validator";

export class CreateProductDto {

    @IsNotEmpty({ message: 'El nombre es requerido' })
    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
    @ApiProperty()
    nombre: string;

    @IsNotEmpty({ message: 'La descripción es requerida' })
    @IsString({ message: 'La descripción debe ser una cadena de texto' })
    @MinLength(3, { message: 'La descripción debe tener al menos 3 caracteres' })
    @MaxLength(20, { message: 'La descripción debe tener como máximo 20 caracteres' })
    @ApiProperty()
    descripcion: string;

    @IsNotEmpty({ message: 'El precio es requerido' })
    @IsNumber({}, { message: 'El precio debe ser un número' })
    @Min(1, { message: 'El precio debe ser mayor o igual a 1' })
    @ApiProperty()
    precio: number;
}
