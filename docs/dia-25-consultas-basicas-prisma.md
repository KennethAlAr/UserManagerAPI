# Día 25 - Consultas básicas con Prisma Client

## Qué he hecho

- He comprobado que PostgreSQL está funcionando.
- He ejecutado el seed del día 24.
- He generado Prisma Client.
- He creado src/prisma.ts.
- He configurado Prisma Client con PrismaPg.
- He importado el cliente generado desde src/generated/prisma/client.
- He creado rutas temporales de debug.
- He consultado usuarios con findMany.
- He consultado usuarios activos con where.
- He buscado usuarios por ID con findUnique.
- He creado usuarios con prisma.user.create.
- He usado select para no devolver passwordHash.
- He comprobado los datos con Prisma Studio.
- He ejecutado npm run build.

## Rutas creadas

| Método | Ruta | Acción |
| --- | --- |---|
| GET | `/api/debug/prisma/users` | Listar usuarios |
| GET | `/api/debug/prisma/users-active` | Listar usuarios activos |
| GET | `/api/debug/prisma/users/:id` | Buscar usuario por ID |
| POST | `/api/debug/prisma/users` | Crear usuario |
| GET | `/api/debug/prisma/users-count` | Obtener el total de usuarios registrados |
| GET | `/api/debug/prisma/users-role/:role` | Listar ususarios por rol |

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users 200 OK
![Prueba GET /api/debug/prisma/users 200 OK](./images/dia-25/GET_api-debug-prisma-users.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-active 200 OK
![Prueba GET /api/debug/prisma/users-active 200 OK](./images/dia-25/GET_api-debug-prisma-users-active.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users/1 200 OK
![Prueba GET /api/debug/prisma/users/1 200 OK](./images/dia-25/GET_api-debug-prisma-users-1.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users/999 404 Not Found
![Prueba GET /api/debug/prisma/users/999 404 Not Found](./images/dia-25/GET_api-debug-prisma-users-999.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users/abc 400 Bad Request
![Prueba GET /api/debug/prisma/users/abc 400 Bad Request](./images/dia-25/GET_api-debug-prisma-users-abc.png)

### Prueba con POSTMAN - POST http://localhost:3000/api/debug/prisma/users 201 Created
![Prueba GET /api/debug/prisma/users 201 Created](./images/dia-25/POST_api-debug-prisma-users.png)

### Prueba con POSTMAN - POST http://localhost:3000/api/debug/prisma/users 409 Conflict
![Prueba GET /api/debug/prisma/users 409 Conflict](./images/dia-25/POST_api-debug-prisma-users_409.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-count 200 OK
![Prueba GET /api/debug/prisma/users-count 200 OK](./images/dia-25/GET_api-debug-prisma-users-count.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-role/user 200 OK
![Prueba GET /api/debug/prisma/users-role/user 200 OK](./images/dia-25/GET_api-debug-prisma-users-role-user.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-role/admin 200 OK
![Prueba GET /api/debug/prisma/users-role/admin 200 OK](./images/dia-25/GET_api-debug-prisma-users-role-admin.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-role/super-admin 400 Bad Request
![Prueba GET /api/debug/prisma/users-role/super-admin 400 Bad Request](./images/dia-25/GET_api-debug-prisma-users-role-super-admin.png)

## Archivo creado

```text
src/prisma.ts
```

## Configuración usada

```ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL no está configurada");
}

const adapter = new PrismaPg({
  connectionString
});

export const prisma = new PrismaClient({ adapter });
```

## Selector seguro

```ts
const userSafeSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true
} as const;
```

## Regla importante

```text
passwordHash no debe devolverse en las respuestas de la API.
```

## Consultas trabajadas

```text
findMany
findUnique
create
where
select
orderBy
```

## Explicación personal

Hoy la API ha empezado a comunicarse con PostgreSQL mediante Prisma Client. Las rutas creadas son temporales y sirven para comprobar que Express puede leer y crear usuarios reales en la base de datos.

## Esquema sobre `prisma.ts`

![Esquema sobre prisma.ts](./images/dia-25/Esquema-prisma.png)

La API usa una instancia compartida de Prisma Client configurada con el adapter de PostgreSQL. Las rutas de Express llaman a Prisma y Prisma consulta la base de datos.

## Antes y después

| Antes | Ahora |
| --- | --- |
| Los usuarios estaban en un array | Los usuarios están en PostgreSQL |
| Al reiniciar se perdían los datos | Los datos persisten |
| Se usaba `users.find(...)` | Se usa `prisma.user.findUnique(...)` |
| Se usaba `users.push(...)` | Se usa `prisma.user.create(...)` |
| No había base de datos real | Prisma consulta PostgreSQL |

## Para qué sirve `select`

Utilizamos `select` en Prisma para filtrar y devolver únicamente las columnas que el cliente o el frontend necesitan consumir, actuando como un escudo de privacidad y eficiencia. Si no lo usáramos y devolviéramos todos los campos por defecto (un comportamiento tipo `SELECT *`), estaríamos exponiendo datos críticos y altamente sensibles que viajan en el modelo de la base de datos, como contraseñas cifradas, tokens de sesión o información interna del sistema. Además de mitigar este grave riesgo de seguridad, el uso de un objeto como `userSafeSelect` optimiza el rendimiento de la API al reducir drásticamente el tamaño de los paquetes JSON que viajan a través de la red, transmitiendo solo la información segura y necesaria.

## ¿Por qué usamos PrismaPg?

Este proyecto utiliza Prisma 7 configurado con el adaptador nativo de PostgreSQL (`PrismaPg`) a través del paquete `@prisma/adapter-pg`. La instancia de Prisma Client se inicializa pasando este adaptador de forma explícita (`new PrismaClient({ adapter })`) para optimizar y flexibilizar la gestión de conexiones con la base de datos. Este enfoque modular, introducido en las versiones más recientes de Prisma, permite separar el motor de consultas (Query Engine) del controlador que habla directamente con PostgreSQL, facilitando una mayor eficiencia en entornos de desarrollo modernos, una mejor compatibilidad con plataformas serverless o edge, y un control más granular sobre los hilos de conexión hacia nuestra base de datos.

## Preparación para separar rutas

### ¿Qué rutas de debug hemos creado?
Hemos creado un conjunto de endpoints bajo el prefijo `/api/debug/prisma/` para testear directamente la integración con la base de datos a través del ORM. Específicamente, hoy hemos implementado:
* `GET /api/debug/prisma/users` (Listar todos los usuarios de la BBDD).
* `GET /api/debug/prisma/users-active` (Filtrar usuarios activos).
* `GET /api/debug/prisma/users/:id` (Buscar un usuario específico por su ID).
* `POST /api/debug/prisma/users` (Insertar un nuevo usuario de prueba).
* `GET /api/debug/prisma/users-count` (Obtener el total de usuarios registrados).
* `GET /api/debug/prisma/users-role/:role` (Filtrar usuarios dinámicamente según su rol).

### ¿Por qué server.ts empieza a crecer demasiado?
`server.ts` está creciendo desmesuradamente porque actualmente centraliza absolutamente **todas las responsabilidades del proyecto** en un solo archivo. No solo inicializa el servidor Express, sino que también acumula las importaciones globales, la declaración de tipos (`User`), las funciones auxiliares de validación (`isEmailTaken`, `isValidPassword`, etc.), la lógica de negocio de más de una docena de endpoints y los middlewares de control de errores.

### ¿Qué código podríamos mover a una carpeta routes?
Para aplicar el principio de responsabilidad única, podríamos extraer **la definición de los endpoints junto con sus funciones controladoras** (los bloques `async (req, res, next) => { ... }`) y organizarlos en archivos separados dentro de una carpeta `routes/`. Por ejemplo, podríamos tener un archivo `user.routes.ts` para la gestión de usuarios y un `debug.routes.ts` para aislar los endpoints de prueba, dejando además las funciones de validación en una carpeta `utils/` o `validators/`.

### ¿Qué pasará cuando añadamos más endpoints?
Si no modularizamos el código pronto, `server.ts` se convertirá en un "archivo monstruo" (*God File*) ilegible, caótico y extremadamente difícil de mantener. A medida que escalemos la API con nuevas entidades (como autenticación, productos o publicaciones), buscar un bug, evitar colisiones de rutas, hacer pruebas unitarias o trabajar en equipo sobre el mismo archivo se volverá una tarea inviable debido a los inevitables conflictos de código.