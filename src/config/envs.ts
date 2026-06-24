import 'dotenv/config'
import * as joi from 'joi';

interface EnvVars {
    PORT: number;
    DATABASE_USER: string;
    DATABASE_PASSWORD: string;
    DATABASE_NAME: string;
    DATABASE_HOST: string;
    DATABASE_PORT: number;
    DATABASE_ROOT_PASSWORD: string;
    PRECIO_USD: number;
    ADMIN_KEY: string;
}

const envsSchema = joi.object({
    PORT: joi.number().required(),
    DATABASE_USER: joi.string().required(),
    DATABASE_PASSWORD: joi.string().required(),
    DATABASE_NAME: joi.string().required(),
    DATABASE_HOST: joi.string().required(),
    DATABASE_PORT: joi.number().required(),
    DATABASE_ROOT_PASSWORD: joi.string().required(),
    PRECIO_USD: joi.number().required(),
    ADMIN_KEY: joi.string().required(),
})
    .unknown()
    .required();

const envToValidate = process.env.NODE_ENV === 'test' ? {
    PORT: 3000,
    DATABASE_URL: 'mysql://localhost:3306/db',
    DATABASE_USER: 'root',
    DATABASE_PASSWORD: 'password',
    DATABASE_NAME: 'db',
    DATABASE_HOST: 'localhost',
    DATABASE_PORT: 3306,
    DATABASE_ROOT_PASSWORD: 'abc123',
    PRECIO_USD: 1400,
    ADMIN_KEY: 'test_key',
    ...process.env
} : process.env;

const { error, value } = envsSchema.validate(envToValidate);

if (error) {
    throw new Error(`Invalid environment variables: ${error.message}`);
}

const envVars: EnvVars = value;


export const envs = {
    port: envVars.PORT,
    databaseUser: envVars.DATABASE_USER,
    databasePassword: envVars.DATABASE_PASSWORD,
    databaseName: envVars.DATABASE_NAME,
    databaseHost: envVars.DATABASE_HOST,
    databasePort: envVars.DATABASE_PORT,
    precioUsd: envVars.PRECIO_USD,
    adminKey: envVars.ADMIN_KEY
};