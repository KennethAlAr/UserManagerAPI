# Día 30 - CRUD persistente ordenado con Prisma y capas

## Qué he hecho

- He creado user.routes.ts.
- He montado userRouter en server.ts.
- He creado rutas reales de usuario.
- He añadido updateUser en el repositorio.
- He añadido deactivateUser en el repositorio.
- He creado createUserService.
- He creado updateUserService.
- He creado deactivateUserService.
- He creado controladores para crear, actualizar y desactivar usuarios.
- He probado GET /api/users.
- He probado GET /api/users/:id.
- He probado POST /api/users.
- He probado PATCH /api/users/:id.
- He probado DELETE /api/users/:id.
- He comprobado los cambios con Prisma Studio.

## Rutas reales creadas

| Método | Ruta | Acción |
| --- | --- |---|
| GET | `/api/users` | Listar usuarios |
| GET | `/api/users/:id` | Consultar usuario |
| POST | `/api/users` | Crear usuario |
| PATCH | `/api/users/:id` | Actualizar usuario |
| DELETE | `/api/users/:id` | Desactivar usuario |

## Flujo actual

```text
Route → Controller → Service → Repository → Prisma → PostgreSQL
```

## Archivos modificados o creados

```text
src/routes/user.routes.ts
src/controllers/user.controller.ts
src/services/user.service.ts
src/repositories/user.repository.ts
src/server.ts
```

## Borrado lógico

El endpoint DELETE no elimina físicamente el usuario.

En su lugar, actualiza:

```text
isActive = false
```

Esto permite conservar el registro en la base de datos.

## Explicación personal

El CRUD persistente permite que la API gestione usuarios reales guardados en PostgreSQL. La arquitectura por capas ayuda a que cada parte del código tenga una responsabilidad clara.

## Esquema CRUD

![Esquema CRUD](./images/dia-30/Esquema-CRUD.png)

El CRUD real de usuarios sigue el flujo completo por capas. Las rutas no acceden a Prisma directamente y los controladores tampoco. El acceso a datos queda concentrado en el repositorio.

## Ejemplos de `Body` para el CRUD

| Método | Ruta | Body necesario |
| :--- | :--- | :--- |
| POST | `/api/users` | `name`, `email`, `password` |
| PATCH | `/api/users/:id` | `name`, `email` o `isActive` |
| DELETE | `/api/users/:id` | ninguno |

## Comparación CRUD en memoria y CRUD persistente

| Operación | En memoria | Con Prisma |
| :--- | :--- | :--- |
| Listar | `users` | `findAllUsers()` |
| Buscar | `users.find(...)` | `findUserById(id)` |
| Crear | `users.push(...)` | `createUser(data)` |
| Actualizar | modificar array | `updateUser(id, data)` |
| Desactivar | cambiar `isActive` en array | `deactivateUser(id)` |

## Preparación para limpieza y refactor

**¿Qué rutas de debug pueden eliminarse?**
* El archivo completo `debug-prisma.routes.ts` y todas sus rutas asociadas (ya tenemos el flujo real montado en `user.routes.ts`).
* Todos los endpoints de prueba en `server.ts` (`/api/debug/body`, `/api/debug/params/:id`, `/api/debug/query`, `/api/debug/headers`, `/api/debug/client`, `/api/debug/request`).
* Toda la sección de "Datos temporales en memoria" y los endpoints antiguos en `server.ts` (como `app.get("/api/users")` que usan el array), ya que ahora la API funciona con Prisma y los controladores.

**¿Qué nombres de funciones podrían mejorarse?**
* Hay redundancia y falta de convención en los nombres. Por ejemplo, en `user.service.ts` tienes `listUsersService` y `getUsersService` haciendo exactamente lo mismo (`return findAllUsers()`).
* Debería unificarse el sufijo en los controladores. Algunos se llaman `listUsers` o `getUserById`, mientras que otros se llaman `createUserController` o `updateUserController`. Sería mejor estandarizar (ej. `listUsersController`, `getUserByIdController`).
* `createDebugUserService` y `createDebugUser` ya no tienen sentido y deberían borrarse.

**¿Qué código se repite?**
* La comprobación de que el ID sea un número válido (`if (Number.isNaN(id)) { throw new AppError(...) }`) se repite en casi todos los métodos de `user.controller.ts` (`getUserById`, `updateUserController`, `deleteUserController`, `reactivateUserController`).
* Las funciones de validación pura (`isNonEmptyString`, `normalizeEmail`, `isValidBasicEmail`, `isValidPassword`) están duplicadas: existen tanto en `server.ts` como en `user.service.ts`.

**¿Qué validaciones podrían extraerse?**
* Las funciones de validación de strings, correos y contraseñas deben extraerse a un archivo de utilidades independiente (por ejemplo, `utils/validators.ts`) para importarse donde hagan falta.
* La validación repetida del `id` en los parámetros de la URL podría extraerse a un **middleware** específico (por ejemplo, `validateIdParam`) que se inyecte en las rutas correspondientes en `user.routes.ts`.

**¿Qué archivos han crecido demasiado?**
* `server.ts`: Ha crecido muchísimo porque actúa como cajón desastre guardando la lógica in-memory antigua, los usuarios falsos y las rutas de debug. Tras la limpieza, debería quedar muy corto (solo importar express, configurar middlewares generales, montar los routers principales y arrancar el puerto).
* `user.controller.ts` y `user.service.ts`: Han crecido artificialmente porque contienen los métodos reales mezclados con los métodos "debug" (como `getActiveUsers` vs `listUsers` con la query). Al borrar las funciones de debug, su tamaño se reducirá drásticamente.