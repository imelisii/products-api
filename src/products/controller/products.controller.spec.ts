import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductService } from '../services/productService';
import { ProductMapper } from '../mappers/product.mapper';
import { CreateProductDto } from '../dto/create-product.dto';
import { Product } from '../entities/product.entity';
import { UpdateProductDto } from '../dto/update-product.dto';

describe('ProductsController', () => {
  let controller: ProductsController;
  let mapper: ProductMapper;
  let service: ProductService;

  beforeEach(async () => {

    const mockProductService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        ProductMapper,
        { provide: ProductService, useValue: mockProductService },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    mapper = module.get<ProductMapper>(ProductMapper);
    service = module.get<ProductService>(ProductService);
  });

  it('Deberia estar definido', () => {
    expect(controller).toBeDefined();
  });


  it("Deberia llamar al servicio de productos para crear un producto con el resultado del mapper", async () => {
    const dto: CreateProductDto = {
      nombre: "test",
      descripcion: "test",
      precio: 1,
    };
    const product = mapper.toEntity(dto);
    jest.spyOn(service, "create").mockResolvedValue(product);

    await controller.create(product)
    expect(service.create).toHaveBeenCalledWith(
      expect.objectContaining({
        nombre: product.nombre,
        descripcion: product.descripcion,
        precio: product.precio,
        active: product.active,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      })
    );
  });






  it("Debe llamar al metodo para actualizar un producto", async () => {
    const dto: UpdateProductDto = {
      nombre: "test",
      descripcion: "test",
      precio: 1,
    };
    jest.spyOn(service, "update").mockResolvedValue(dto as Product);
    await controller.update(1, dto)
    expect(service.update).toHaveBeenCalledWith(1, dto);
  })



  it("Deberia llamar al metodo para eliminar un producto", async () => {
    const mockProduct: Product = {
      id: 1,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      active: false,
    };




    const productId = 1;
    jest.spyOn(service, "remove").mockResolvedValue(mockProduct);
    await controller.remove(productId);
    expect(service.remove).toHaveBeenCalledWith(productId);
  })
});
