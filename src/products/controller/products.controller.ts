import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe, NotFoundException, Query } from '@nestjs/common';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { ProductMapper } from '../mappers/product.mapper';
import { ProductService } from '../services/productService';
import { AdminKey } from 'src/config/decorators/admin-key.decorator';
import { ApiHeader, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ProductResponseDto } from '../dto/responses/product-response.dto';
import { PaginationDto } from 'src/common/pagination/pagination.dto';
import { ProductResponseWhitMetadataDto } from '../dto/responses/product-response-with-metadata';




@ApiTags("Productos")
@Controller('/productos')
export class ProductsController {
  constructor(private readonly productsService: ProductService,
    private readonly productMapper: ProductMapper,
  ) { }


  @AdminKey()
  @Post()
  @ApiResponse({ status: 201, type: ProductResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiSecurity('Admin-API-Key')
  async create(@Body() createProductDto: CreateProductDto): Promise<ProductResponseDto> {
    const newProduct = this.productMapper.toEntity(createProductDto);
    const productCreated = await this.productsService.create(newProduct);
    return this.productMapper.toResponse(productCreated);
  }

  @Get()
  @ApiResponse({ status: 200, type: ProductResponseWhitMetadataDto })
  async findAll(@Query() paginationDto?: PaginationDto): Promise<ProductResponseWhitMetadataDto> {
    const { products, metadata } = await this.productsService.findAll(paginationDto);
    return this.productMapper.toResponseWhitMetadata(products, metadata);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: ProductResponseDto })
  async findOne(@Param('id') id: string): Promise<ProductResponseDto> {
    const product = await this.productsService.findOne(+id);
    return this.productMapper.toResponse(product);
  }

  @AdminKey()
  @Put(':id')
  @ApiResponse({ status: 200, type: ProductResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Not Found' })
  @ApiSecurity('Admin-API-Key')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto): Promise<ProductResponseDto> {
    const productToUpdate = this.productMapper.toPartialEntity(updateProductDto)
    const productUpdated = await this.productsService.update(id, productToUpdate)
    return this.productMapper.toResponse(productUpdated);
  }


  @AdminKey()
  @Delete(':id')
  @ApiResponse({ status: 200, type: ProductResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Not Found' })
  @ApiSecurity('Admin-API-Key')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<ProductResponseDto> {
    const deletedProduct = await this.productsService.remove(+id);
    return this.productMapper.toResponse(deletedProduct);
  }
}
