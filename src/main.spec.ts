import { NestFactory } from "@nestjs/core";
import { bootstrap } from "./main";
import { ApiProperty, SwaggerModule } from "@nestjs/swagger";




jest.mock("@nestjs/common", () => ({
    Logger: jest.fn().mockReturnValue({
        log: jest.fn(),
        error: jest.fn(),
        warn: jest.fn(),
    }),
    ValidationPipe: jest.requireActual("@nestjs/common").ValidationPipe
}))

jest.mock("@nestjs/core", () => ({
    NestFactory: {
        create: jest.fn().mockReturnValue({
            setGlobalPrefix: jest.fn(),
            useGlobalPipes: jest.fn(),
            listen: jest.fn()
        })
    }
}))


jest.mock("@nestjs/swagger", () => ({
    DocumentBuilder: jest.fn().mockReturnValue({
        setTitle: jest.fn().mockReturnThis(),
        setDescription: jest.fn().mockReturnThis(),
        setVersion: jest.fn().mockReturnThis(),
        addApiKey: jest.fn().mockReturnThis(),
        build: jest.fn(),
    }),

    ApiProperty: jest.fn(),
    SwaggerModule: {
        createDocument: jest.fn().mockRejectedValue("document"),
        setup: jest.fn().mockReturnThis(),
    }

}))

jest.mock("./app.module", () => ({
    AppModule: jest.fn().mockReturnValue("AppModule"),
}))

describe("Main", () => {
    test("Deberia configurar app", async () => {
        await bootstrap();
    })
})