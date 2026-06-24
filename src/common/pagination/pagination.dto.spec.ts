import { plainToClass } from "class-transformer"
import { PaginationDto } from "./pagination.dto";
import { validate } from "class-validator";

describe('PaginationDto', () => {
    it("Deberia funcionar con los valores por defecto", async () => {
        const dto = plainToClass(PaginationDto, {});
        const errors = await validate(dto);
        expect(dto).toBeDefined();
        expect(errors.length).toBe(0);
    });


    it("Deberia validar el limit como numero positivo", async () => {
        const dto = plainToClass(PaginationDto, { limit: -1 });
        const errors = await validate(dto);
        const limitError = errors.find(error => error.property === "limit");

        expect(limitError).toBeDefined();
        expect(limitError?.constraints).toHaveProperty("min");
    });


    it("Deberia validar el page como numero positivo", async () => {
        const dto = plainToClass(PaginationDto, { page: -1 });
        const errors = await validate(dto);
        const pageError = errors.find(error => error.property === "page");
        expect(pageError).toBeDefined();
        expect(pageError?.constraints).toHaveProperty("isPositive");
    })





})