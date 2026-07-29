import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { ProductRepository } from './product.repository';

@Injectable()
export class TypeOrmProductRepository implements ProductRepository {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(product: Product): Promise<Product> {
    const newProduct = this.productRepository.create(product);
    return this.productRepository.save(newProduct);
  }

  async save(product: Partial<Product>): Promise<Product> {
    return this.productRepository.save(product);
  }

  async findById(id: number): Promise<Product | null> {
    return this.productRepository.findOneBy({ id });
  }

  async findPaginated(page: number, limit: number): Promise<[Product[], number]> {
    return this.productRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      where: {
        active: true,
      },
    });
  }

  async softDelete(id: number): Promise<void> {
    await this.productRepository.update(id, { active: false });
  }
}
