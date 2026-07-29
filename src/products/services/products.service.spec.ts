import { Test, TestingModule } from "@nestjs/testing";
import { ProductService } from "./productService";
import { ProductsServiceImpl } from "./product.service.impl";
import { ProductRepository } from "../repositories/product.repository";
import { Product } from "../entities/product.entity";
import { NotFoundException } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { PaginationDto } from "src/common/pagination/pagination.dto";

describe('ProductsService', () => {
  let service: ProductService;

  const mockProductRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findById: jest.fn(),
    findPaginated: jest.fn(),
    softDelete: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: ProductService, useClass: ProductsServiceImpl },
        { provide: ProductRepository, useValue: mockProductRepository },
      ],
    }).compile();


    service = module.get<ProductService>(ProductService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it("Deberia crear un producto", async () => {
    const newProduct: Product = {
      id: 1,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockProductRepository.create.mockResolvedValue(newProduct);
    const result = await service.create(newProduct);
    expect(result).toEqual(
      expect.objectContaining({
        nombre: newProduct.nombre,
        descripcion: newProduct.descripcion,
        precio: newProduct.precio,
        active: newProduct.active,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      })
    );
  });

  it("Deberia obtener un producto por id", async () => {
    const id = 1;
    const mockProduct: Product = {
      id: id,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockProductRepository.findById.mockResolvedValue(mockProduct);
    const result = await service.findOne(id);
    expect(result).toEqual(mockProduct);
    expect(mockProductRepository.findById).toHaveBeenCalledWith(id);
  });

  it("Deberia actualizar un producto", async () => {
    const id = 1;
    const existingProduct: Product = {
      id: id,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedProduct: Product = {
      ...existingProduct,
      nombre: "test updated",
    };

    mockProductRepository.findById.mockResolvedValue(existingProduct);
    mockProductRepository.save.mockResolvedValue(updatedProduct);

    const result = await service.update(id, { nombre: "test updated" });
    expect(result).toEqual(updatedProduct);
  });

  it("Deberia eliminar un producto", async () => {
    const id = 1;
    const deletedProduct: Product = {
      id: id,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockProductRepository.findById.mockResolvedValue(deletedProduct);
    mockProductRepository.softDelete.mockResolvedValue(undefined);

    const result = await service.remove(id);
    expect(result).toEqual(deletedProduct);
    expect(mockProductRepository.softDelete).toHaveBeenCalledWith(id);
  });

  it("Deberia de arrojar un error si no encuentra el producto", async () => {
    const id = 1;

    mockProductRepository.findById.mockResolvedValue(null);
    await expect(service.findOne(id)).rejects.toThrow(NotFoundException);
  });

  it("Deberia devolver los productos y la metadata de paginacion", async () => {
    const page = 1;
    const limit = 10;

    const paginationDto = plainToClass(PaginationDto, { limit: limit, page: page });

    const mockProducts = [
      { id: 1, nombre: "test", descripcion: "test", precio: 1, active: true, createdAt: new Date(), updatedAt: new Date() },
      { id: 2, nombre: "test", descripcion: "test", precio: 1, active: true, createdAt: new Date(), updatedAt: new Date() },
    ];

    mockProductRepository.findPaginated.mockResolvedValue([mockProducts, mockProducts.length]);

    const result = await service.findAll(paginationDto);
    expect(result).toEqual(
      expect.objectContaining({
        products: mockProducts,
        metadata: {
          total: mockProducts.length,
          currentPage: page,
          perPage: limit,
          lastPage: Math.ceil(mockProducts.length / limit),
        }
      })
    );
  });
});
