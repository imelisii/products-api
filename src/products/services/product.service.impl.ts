import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from '../entities/product.entity';
import { ProductService } from './productService';
import { ProductRepository } from '../repositories/product.repository';
import { PaginationDto } from 'src/common/pagination/pagination.dto';
import { PaginationMetadata } from 'src/common/pagination/pagination-metadata';
import { ProductsWithPaginationMetadataDto } from '../dto/products-with-pagination-metadata.dto';

@Injectable()
export class ProductsServiceImpl implements ProductService {
    constructor(
        private readonly productRepository: ProductRepository,
    ) { }

    create(newProduct: Product): Promise<Product> {
        return this.productRepository.create(newProduct);
    }

    async findAll(paginationDto?: PaginationDto): Promise<ProductsWithPaginationMetadataDto> {
        const { limit = 10, page = 1 } = paginationDto || {};

        const [products, total] = await this.productRepository.findPaginated(page, limit);

        const metadata: PaginationMetadata = {
            total,
            currentPage: page,
            perPage: limit,
            lastPage: Math.ceil(total / limit),
        };

        return {
            products,
            metadata,
        };
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productRepository.findById(id);
        if (!product || !product.active) throw new NotFoundException(`Producto con id ${id} no encontrado`);

        return product;
    }

    async update(id: number, product: Partial<Product>): Promise<Product> {
        await this.findOne(id);
        return this.productRepository.save({ id, ...product });
    }

    async remove(id: number): Promise<Product> {
        const productToDelete = await this.findOne(id);
        await this.productRepository.softDelete(id);
        return productToDelete;
    }
}
