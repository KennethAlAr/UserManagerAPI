# Día 29 - Repositorio con Prisma

## Qué he hecho

- He creado la carpeta src/repositories.
- He creado user.repository.ts.
- He movido las consultas Prisma desde el servicio al repositorio.
- He creado funciones de acceso a datos.
- He creado findAllUsers.
- He creado findActiveUsers.
- He creado findUserById.
- He creado findUsersCount.
- He creado findUsersByRole.
- He creado findUserByEmail.
- He creado createUser.
- He modificado user.service.ts para usar el repositorio.
- He comprobado que user.controller.ts no necesita conocer el repositorio.
- He probado que las rutas siguen funcionando.

## Archivos creados

```text
src/repositories/user.repository.ts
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
  repositories/
    user.repository.ts
  routes/
    health.routes.ts
    debug-prisma.routes.ts
  services/
    user.service.ts
```

## Funciones del repositorio

| Función | Responsabilidad |
| --- | --- |
| `findAllUsers` | Obtener todos los usuarios |
| `findActiveUsers` | Obtener usuarios activos |
| `findUserById` | Buscar usuario por ID |
| `findUsersCount` | Cuenta el número de usuarios |
| `findUsersByRole` | Buscar usuarios por rol |
| `findUserByEmail` | Buscar usuario por email |
| `createUser` | Crear usuario |

## Flujo actual

```text
Route → Controller → Service → Repository → Prisma → PostgreSQL
```

## Explicación personal

El repositorio se encarga del acceso a datos. El servicio ya no usa Prisma directamente, sino que llama a funciones del repositorio. Esto permite separar mejor las reglas de negocio del acceso a la base de datos.

## Esquema `repository`

![Esquema repository](./images/dia-29/Esquema-repository.png)

El repositorio es la capa que usa Prisma Client. El servicio deja de conocer los detalles concretos de acceso a base de datos.

## Comparación entre capas

| Capa | Qué hace | Ejemplo |
| --- | --- |---|
| Route | Define URL y método | `GET /users` |
| Controller | Lee req y responde con res | `getUsers` |
| Service | Aplica reglas de negocio | `getUserByIdService` |
| Repository | Consulta o modifica datos | `findUserById` |
| Prisma | Ejecuta consultas contra PostgreSQL | `prisma.user.findUnique` |

## Antes y después

Antes, el servicio consultaba Prisma directamente:

```ts
return prisma.user.findMany({
  select: userSafeSelect
});
```

Ahora, el servicio llama al repositorio:

```ts
return findAllUsers();
```

Y el repositorio se encarga de Prisma:

```ts
export function findAllUsers() {
  return prisma.user.findMany({
    select: userSafeSelect
  });
}
```

## Qué es un repositorio

Un repositorio es una capa de abstracción intermedia que centraliza y agrupa todas las operaciones de acceso y manipulación de datos (como consultas, inserciones, actualizaciones y eliminaciones).

Su propósito principal es aislar la lógica de negocio de los detalles técnicos de la persistencia. Al implementar esta capa, los servicios de la aplicación no necesitan conocer cómo se realizan las consultas ni qué ORM (como Prisma) o base de datos se está utilizando por debajo; simplemente solicitan la información al repositorio. Esto simplifica el mantenimiento, evita la duplicación de código de consultas y permite cambiar la tecnología de base de datos en el futuro sin alterar la lógica del resto del sistema.

## Comparación `Service` y `Repository`

| Aspecto | Service | Repository |
| :--- | :---: | :---: |
| Valida reglas de negocio | Sí | No |
| Normaliza email | Sí | No |
| Decide si lanzar AppError | Sí | No |
| Usa Prisma Client | No | Sí |
| Ejecuta findMany | No | Sí |
| Devuelve datos de la base de datos | No | Sí |

## Preparación para CRUD persistente ordenado

### ¿Qué rutas temporales de debug deberían convertirse en rutas reales?
De las rutas actuales bajo el prefijo `/api/debug/prisma`, las fundamentales que deben migrar a la API real son las operaciones básicas de lectura y creación:
* `GET /users` 
* `GET /users/:id` 
* `POST /users` 

*Nota: Las consultas específicas (como `/users-active`, `/users-role/:role`, `/user-by-email/:email`) no deberían ser rutas separadas en la API final. Lo ideal es integrarlas como parámetros de consulta en la ruta principal (ej: `GET /api/users?role=admin&status=active`).*

### ¿Qué endpoints definitivos de usuarios necesitamos?
Para consolidar un CRUD completo y estandarizado (RESTful), la API deberá exponer las siguientes rutas bajo el prefijo `/api`:
* `GET /api/users` (Listado general de usuarios).
* `GET /api/users/:id` (Detalle de un usuario específico).
* `POST /api/users` (Creación de un nuevo usuario).
* `PATCH /api/users/:id` (Actualización parcial de los datos de un usuario).
* `DELETE /api/users/:id` (Eliminación de un usuario, ya sea mediante borrado físico o lógico).

### ¿Qué funciones faltan en el repositorio?
Dado que ya existen métodos de lectura y creación, faltan las operaciones para modificar y eliminar registros en la base de datos a través de Prisma:
* `updateUser(id, data)`: Para ejecutar `prisma.user.update()`.
* `deleteUser(id)`: Para ejecutar `prisma.user.delete()` (o un `update` cambiando el estado a inactivo, si se opta por un *soft delete*).

### ¿Qué funciones faltan en el servicio?
Falta la capa de lógica de negocio que orqueste las nuevas operaciones del repositorio:
* `updateUserService(id, data)`: Encargada de validar los nuevos datos (ej. verificar que el email no esté en uso por otro usuario) antes de llamar al repositorio.
* `deleteUserService(id)`: Encargada de verificar si el usuario existe y comprobar si las reglas de negocio permiten su eliminación, para luego delegar la acción al repositorio.