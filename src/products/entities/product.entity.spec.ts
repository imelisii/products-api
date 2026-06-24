import { Product } from "./product.entity";

describe('Product Entity', () => {
    it('Debería crear un producto ', () => {
        const product = new Product();
        product.nombre = 'Test';
        product.descripcion = 'Test';
        product.precio = 1;
        product.createdAt = new Date();
        product.updatedAt = new Date();
        product.active = true;

        expect(product).toBeInstanceOf(Product);
    })


    it("Deberia crear un producto con las propiedades correctas", () => {
        const product = new Product();
        product.nombre = 'Test';
        product.descripcion = 'Test';
        product.precio = 1;
        product.active = true;
        product.createdAt = new Date();
        product.updatedAt = new Date();

        expect(product.nombre).toBe('Test');
        expect(product.descripcion).toBe('Test');
        expect(product.precio).toBe(1);
        expect(product.active).toBe(true);
        expect(product.createdAt).toBeInstanceOf(Date);
        expect(product.updatedAt).toBeInstanceOf(Date);
    })
})