import { Product } from '../entities/product.entity';

export abstract class ProductRepository {
  abstract create(product: Product): Promise<Product>;
  abstract save(product: Partial<Product>): Promise<Product>;
  abstract findById(id: number): Promise<Product | null>;
  abstract findPaginated(page: number, limit: number): Promise<[Product[], number]>;
  abstract softDelete(id: number): Promise<void>;
}
