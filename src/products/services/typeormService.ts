import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { ProductService } from './productService';
import { PaginationDto } from 'src/common/pagination/pagination.dto';
import { PaginationMetadata } from 'src/common/pagination/pagination-metadata';
import { ProductsWithPaginationMetadataDto } from '../dto/products-with-pagination-metadata.dto';




@Injectable()
export class TypeOrmProductsService implements ProductService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) { }

    create(newProduct: Product): Promise<Product> {
        const product = this.productRepository.create(newProduct);
        return this.productRepository.save(product);
    }

    async findAll(paginationDto?: PaginationDto): Promise<ProductsWithPaginationMetadataDto> {
        const { limit = 10, page = 1 } = paginationDto || {};

        const total = await this.productRepository.count({
            where: {
                active: true,
            },

        });

        const metadata: PaginationMetadata = {
            total,
            currentPage: page,
            perPage: limit,
            lastPage: Math.ceil(total / limit),
        }

        return {
            products: await this.productRepository.find({
                skip: (page - 1) * limit,
                take: limit,
                where: {
                    active: true
                }
            }),
            metadata
        }
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productRepository.findOneBy({ id });
        if (!product || !product.active) throw new NotFoundException(`Producto con id ${id} no encontrado`);

        return product;
    }

    async update(id: number, product: Partial<Product>): Promise<Product> {
        await this.findOne(id);
        return this.productRepository.save({ id, ...product });

    }

    async remove(id: number): Promise<Product> {
        const productToDelete = await this.findOne(id);
        await this.productRepository.update(id, { active: false });
        return productToDelete;
    }




}
