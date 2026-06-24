import { Injectable } from "@nestjs/common";
import { Product } from "../entities/product.entity";
import { ProductResponseDto } from "../dto/responses/product-response.dto";
import { envs } from "src/config/envs";
import { CreateProductDto } from "../dto/create-product.dto";
import { PaginationMetadata } from "src/common/pagination/pagination-metadata";
import { UpdateProductDto } from "../dto/update-product.dto";

@Injectable()
export class ProductMapper {
    toResponse(producto: Product): ProductResponseDto {
        return {
            id: producto.id!,
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            precio: producto.precio,
            precio_usd: parseFloat((producto.precio / envs.precioUsd).toFixed(2)),
        };


    }

    toEntity(createProductDto: CreateProductDto): Product {
        return {
            nombre: createProductDto.nombre,
            descripcion: createProductDto.descripcion,
            precio: createProductDto.precio,
            createdAt: new Date(),
            updatedAt: new Date(),
            active: true,
        }
    }

    toResponseWhitMetadata(products: Product[], metadata: PaginationMetadata) {
        return {
            products: products.map((product) => this.toResponse(product)),
            metadata
        }
    }



    toPartialEntity(productToUpdate: UpdateProductDto): Partial<Product> {
        return {
            nombre: productToUpdate.nombre && productToUpdate.nombre,
            descripcion: productToUpdate.descripcion && productToUpdate.descripcion,
            precio: productToUpdate.precio && productToUpdate.precio,
        }

    }
}

