# Día 28 - Servicios

## Qué he hecho

- He creado la carpeta src/services.
- He creado la carpeta src/errors.
- He creado la clase AppError.
- He creado user.service.ts.
- He movido lógica de negocio desde el controlador al servicio.
- He creado getUsersService.
- He creado getActiveUsersService.
- He creado getUserByIdService.
- He creado createDebugUserService.
- He creado getUsersCountService.
- He creado getUsersByRoleService.
- He limpiado user.controller.ts.
- He comprobado que las rutas siguen funcionando.
- He probado errores de validación y email duplicado.

## Archivos creados

```text
src/errors/AppError.ts
src/services/user.service.ts
```

## Estructura actual

```text
src/
  prisma.ts
  server.ts
  controllers/
    health.controller.ts
    user.controller.ts
  errors/
    AppError.ts
  routes/
    health.routes.ts
    debug-prisma.routes.ts
  services/
    user.service.ts
```

## Servicios creados

| Servicio | Responsabilidad |
| --- | --- |
| `getUsersService` | Obtener todos los usuarios |
| `getActiveUsersService` | Obtener usuarios activos |
| `getUserByIdService` | Buscar un usuario por ID |
| `createDebugUserService` | Validar y crear un usuario temporal |
| `getUsersCountService` | Obtener número de usuarios |
| `getUsersByRoleService` | Buscar usuarios por rol |

## Antes y después

Antes, el controlador validaba datos y consultaba Prisma directamente.

Ahora, el controlador llama al servicio:

```ts
const createdUser = await createDebugUserService(req.body);
```

Y el servicio contiene la lógica de validación y creación.

## Explicación personal

Un servicio contiene reglas de negocio. En este proyecto, user.service.ts se encarga de validar datos, normalizar email, comprobar errores y crear usuarios. El controlador queda más centrado en recibir la petición y devolver la respuesta HTTP.

## Esquema `services`

![Esquema services](./images/dia-28/Esquema-services.png)

En este día el servicio todavía usa Prisma directamente. En el próximo paso se creará una capa de repositorio para separar el acceso a datos.

## Responsabilidades actuales

| Capa | Responsabilidad |
| --- | --- |
| Route | Define URL y método HTTP |
| Controller | Lee req, llama al servicio y responde |
| Service | Aplica reglas de negocio |
| Prisma | Accede temporalmente a PostgreSQL |

## Qué es lógica de negocio

La lógica de negocio es el conjunto de reglas, validaciones y condiciones que definen cómo debe comportarse una aplicación. Es el "cerebro" del sistema: no le importa cómo se ve la interfaz o qué base de datos se usa, solo se encarga de aplicar los requisitos del proyecto para decidir qué acciones están permitidas y cuáles no.

**Ejemplos:**
* El email no puede repetirse.
* La contraseña debe tener mínimo 6 caracteres.
* Un usuario inactivo no podrá iniciar sesión.
* Un ADMIN podrá cambiar roles.

## Comparación `Controller` y `Service`

| Aspecto | Controller | Service |
| :--- | :---: | :---: |
| Trabaja con `req` y `res` | Sí | No |
| Devuelve `res.status().json()` | Sí | No |
| Aplica reglas de negocio | No | Sí |
| Normaliza email | No | Sí |
| Llama a funciones de datos | No | Sí |
| Conoce códigos HTTP | Sí | No |

## Preparación para repositorios

**¿Qué consultas Prisma hay todavía dentro del servicio?**
Actualmente, los métodos directos de base de datos como `prisma.user.findMany()` (búsqueda por rol), `prisma.user.create()` (creación de usuario) y `prisma.user.findUnique()` (búsqueda por email) están ejecutándose dentro de los servicios.

**¿Qué funciones podrían moverse a user.repository.ts?**
Toda la interacción con Prisma. Se pueden crear funciones dedicadas como `findUsersByRole()`, `createUser()` y `findUserByEmail()` que encapsulen estas consultas.

**¿Qué debería hacer un repositorio?**
Un repositorio debe encargarse exclusivamente de la persistencia (leer, escribir, actualizar o borrar datos en la base de datos). Su función es aislar las herramientas de datos (como Prisma), dejando al servicio la responsabilidad exclusiva de aplicar las reglas y lógica de negocio.