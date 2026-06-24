
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>





# Products-API
### API Crud de productos con validaciones, paginación, swagger que devuelve detalle del producto con precio en USD y ARS.


# Instalación (Desarrollo)

```bash
1. ejecutar git clone https://github.com/imelisii/products-api.git para clonar el proyecto
```

```bash
2. ejecutar cd products-api para entrar al proyecto
```

```bash
3. ejecutar npm install para instalar las dependencias
```

```bash
4. copiar el contenido del archivo .env.example a un archivo llamado .env
```

```bash
5. ejecutar  Editar el archivo .env con la informacion correspondiente:

   - PORT: Puerto en el que se ejecutara la aplicacion
   - DATABASE_USER: Usuario de la base de datos
   - DATABASE_PASSWORD: Contraseña de la base de datos
   - DATABASE_NAME: Nombre de la base de datos 
   - DATABASE_HOST: Host de la base de datos 
   - DATABASE_PORT: Puerto de la base de datos
   - DATABASE_ROOT_PASSWORD: Contraseña del root
   - PRECIO_USD: Precio del dolar
   - ADMIN_KEY: Clave de administrador
```

```bash
6. ejecutar docker-compose.dev.yml -d para levantar la base de datos
```

```bash
7. ejecutar npm run start:dev para iniciar la aplicacion
```



## Instalación (Pruebas)
```bash
1. ejecutar git clone https://github.com/imelisii/products-api.git para clonar el proyecto
```

```bash
2. ejecutar cd products-api para entrar al proyecto
```

```bash
3.  Copiar el contenido del archivo .env.example a un archivo llamado .env
```

```bash
4.  Editar el archivo .env con la informacion correspondiente:

   - PORT: Puerto en el que se ejecutara la aplicacion
   - DATABASE_USER: Usuario de la base de datos
   - DATABASE_PASSWORD: Contraseña de la base de datos
   - DATABASE_NAME: Nombre de la base de datos 
   - DATABASE_HOST: Host de la base de datos 
   - DATABASE_PORT: Puerto de la base de datos
   - DATABASE_ROOT_PASSWORD: Contraseña del root
   - PRECIO_USD: Precio del dolar
   - ADMIN_KEY: Clave de administrador
```

```bash
 ejecutar docker compose docker-compose up -d para levantar el proyecto completo en docker (api + db)
```



# Uso
## Endpoints
### Crear un producto
 POST localhost:3000/api/productos 

 ```bash
curl --location 'localhost:3000/api/productos' \
--header 'x-admin-key: [ADMIN_API_KEY]' \
--header 'Content-Type: application/json' \
--data '{
    "nombre":"Producto Testing",
    "descripcion":"Product desc",
    "precio":145000
}'

Respuesta: 
{
    "id": 1,
    "nombre": "Producto Testing",
    "descripcion": "Product desc",
    "precio": 145000,
    "precio_usd": 100
}
```

### Obtener todos los productos
 GET  localhost:3000/api/productos

 ```bash
 curl --location 'localhost:3000/api/productos'

 Respuesta:
 {
    "products": [
        {
            "id": 1,
            "nombre": "Producto Testing",
            "descripcion": "Product desc",
            "precio": 145000,
            "precio_usd": 100
        },
        {
            "id": 2,
            "nombre": "Producto Testing",
            "descripcion": "Product desc",
            "precio": 200000,
            "precio_usd": 137.93
        }
    ],
    "metadata": {
        "total": 2,
        "currentPage": 1,
        "perPage": 10,
        "lastPage": 1
    }
}

```

### Obtener un producto por ID
 GET localhost:3000/api/productos/1

 ```bash
curl --location 'localhost:3000/api/productos/1'

Respuesta:
{
    "id": 1,
    "nombre": "Producto Testing",
    "descripcion": "Product desc",
    "precio": 145000,
    "precio_usd": 100
}
 

```

### Actualizar un producto
 PUT localhost:3000/api/products/1

 ```bash
 curl --location --request PUT 'localhost:3000/api/productos/1' \
--header 'x-admin-key: [ADMIN_API_KEY]' \
--header 'Content-Type: application/json' \
--data '{
    "nombre":"demo",
    "descripcion":"demo",
    "precio": 150000
}'
Respuesta:
 {
    "id": 1,
    "nombre": "demo",
    "descripcion": "demo",
    "precio": 150000,
    "precio_usd": 103.45
}
```

### Eliminar un producto
 DELETE localhost:3000/api/productos/1

 ```bash
 curl --location --request PUT 'localhost:3000/api/productos/2' \
--header 'x-admin-key: [ADMIN_API_KEY]'
{
    "id": 1,
    "nombre": "demo",
    "descripcion": "demo",
    "precio": 150000,
    "precio_usd": 103.45
}

```
### Health Check
 GET localhost:3000/health
 ```bash
 curl --location 'localhost:3000/health'

Respuesta:
{
    "status": "ok",
    "info": {
        "database": {
            "status": "up"
        }
    },
    "error": {},
    "details": {
        "database": {
            "status": "up"
        }
    }
}
```

# Documentación de Swagger
- http://localhost:3000/api-docs


