import { Test, TestingModule } from "@nestjs/testing";
import { ProductService } from "./productService";
import { TypeOrmProductsService } from "./typeormService";
import { getRepositoryToken } from "@nestjs/typeorm";
import { Product } from "../entities/product.entity";
import { NotFoundException } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { PaginationDto } from "src/common/pagination/pagination.dto";


describe('ProductsService', () => {
  let service: ProductService;

  const mockProductRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    findOneBy: jest.fn(),
    update: jest.fn(),
    count: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: ProductService, useClass: TypeOrmProductsService },
        { provide: getRepositoryToken(Product), useValue: mockProductRepository },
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
    }


    mockProductRepository.save.mockResolvedValue(newProduct);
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
  })


  it("Deberia obtener un producto por id", async () => {
    const id = 1
    const mockProduct: Product = {
      id: id,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockProductRepository.findOneBy.mockResolvedValue(mockProduct);
    const result = await service.findOne(id);
    expect(result).toEqual(mockProduct);
    expect(mockProductRepository.findOneBy).toHaveBeenCalledWith({ id: id });
  })


  it("Deberia actualizar un producto", async () => {
    const id = 1
    const updatedProduct: Product = {
      id: id,
      nombre: "test",
      descripcion: "test",
      precio: 1,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockProductRepository.update.mockResolvedValue(updatedProduct);
    const result = await service.update(id, updatedProduct);
    expect(result).toEqual(
      expect.objectContaining({
        id: id,
        nombre: "test",
        descripcion: "test",
        precio: 1,
        active: true,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      }),
    );

  })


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
    mockProductRepository.update.mockResolvedValue(deletedProduct);
    const result = await service.remove(id);
    expect(result).toEqual(
      expect.objectContaining({
        id: id,
        nombre: "test",
        descripcion: "test",
        precio: 1,
        active: true,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      }),
    );
  })


  it("Deberia de arrojar un error si no encuentra el producto", async () => {
    const id = 1;

    mockProductRepository.findOneBy.mockReturnValue(null);
    await expect(service.findOne(id)).rejects.toThrow(NotFoundException);
  })

  it("Deberia devolver los productos y la metadata de paginacion", async () => {
    const page = 1
    const limit = 10



    const paginationDto = plainToClass(PaginationDto, { limit: limit, page: page })

    const mockPorducts = [
      { id: 1, nombre: "test", descripcion: "test", precio: 1, active: true, createdAt: new Date(), updatedAt: new Date() },
      { id: 2, nombre: "test", descripcion: "test", precio: 1, active: true, createdAt: new Date(), updatedAt: new Date() },
    ]

    mockProductRepository.find.mockResolvedValue(mockPorducts);
    mockProductRepository.count.mockResolvedValue(mockPorducts.length);

    const result = await service.findAll(paginationDto);
    expect(result).toEqual(
      expect.objectContaining({
        products: mockPorducts,
        metadata: {
          total: mockPorducts.length,
          currentPage: page,
          perPage: limit,
          lastPage: Math.ceil(mockPorducts.length / limit),
        }
      })
    );




  })


});
