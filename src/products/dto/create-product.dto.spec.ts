import { validate, validateSync } from "class-validator";
import { ProductResponseDto } from "./responses/product-response.dto";
import { CreateProductDto } from "./create-product.dto";


describe("CreateProductDTO", () => {
    it("Deberia transformar un objeto a ProductDTO", async () => {
        const dto = new CreateProductDto()
        dto.nombre = "test";
        dto.descripcion = "test";
        dto.precio = 10;

        const errors = await validate(dto);
        expect(errors.length).toBe(0);
    })


    it("Deberia validar que el precio sea mayor a 0", async () => {
        const dto = new CreateProductDto();
        dto.nombre = "test";
        dto.descripcion = "test";
        dto.precio = 0;

        const errors = await validate(dto);
        const priceError = errors.find(error => error.property === 'precio');

        expect(priceError).toBeDefined();
        expect(priceError?.constraints).toBeDefined()
        expect(priceError?.constraints).toEqual({ min: 'El precio debe ser mayor o igual a 1' })
    })


    it("Deberia validar que el nombre no tenga menos de 3 caracteres", async () => {
        const dto = new CreateProductDto();
        dto.nombre = "te";
        dto.descripcion = "test";
        dto.precio = 1;

        const errors = await validate(dto);
        const nameError = errors.find(error => error.property === 'nombre');

        expect(nameError).toBeDefined();
        expect(nameError?.constraints).toBeDefined()
        expect(nameError?.constraints).toEqual({ minLength: 'El nombre debe tener al menos 3 caracteres' })
    })

    it("Deberia validar que la descripcion no tenga menos de 3 caracteres", async () => {
        const dto = new CreateProductDto();
        dto.nombre = "test";
        dto.descripcion = "te";
        dto.precio = 1;

        const errors = await validate(dto);
        const descriptionError = errors.find(error => error.property === 'descripcion');

        expect(descriptionError).toBeDefined();
        expect(descriptionError?.constraints).toBeDefined()
        expect(descriptionError?.constraints).toEqual({ minLength: 'La descripción debe tener al menos 3 caracteres' })
    })

    it("Deberia validar que la descripcion no exceda los 20 caracteres", async () => {
        const dto = new CreateProductDto();
        dto.nombre = "test";
        dto.descripcion = "a".repeat(21);
        dto.precio = 1;

        const errors = await validate(dto);
        const descriptionError = errors.find(error => error.property === 'descripcion');

        expect(descriptionError).toBeDefined();
        expect(descriptionError?.constraints).toBeDefined()
        expect(descriptionError?.constraints).toEqual({ maxLength: 'La descripción debe tener como máximo 20 caracteres' })
    })
})