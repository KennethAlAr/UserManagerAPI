# Día 31 - Limpieza y refactor

## Qué he hecho

- He revisado el proyecto después de crear el CRUD persistente.
- He eliminado o apartado rutas temporales de debug.
- He limpiado server.ts.
- He revisado user.routes.ts.
- He limpiado user.controller.ts.
- He revisado user.service.ts.
- He revisado user.repository.ts.
- He creado utilidades reutilizables.
- He creado parse.utils.ts.
- He creado string.utils.ts.
- He eliminado imports innecesarios.
- He comprobado que las rutas principales siguen funcionando.
- He ejecutado npm run build.
- He actualizado el README.

## Estructura después del refactor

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
    user.routes.ts
  services/
    user.service.ts
  utils/
    parse.utils.ts
    string.utils.ts
```

## Rutas principales

| Método | Ruta | Acción |
| --- | --- |---|
| GET | `/api/health` | Estado de la API |
| GET | `/api/users` | Listar usuarios |
| GET | `/api/users/:id` | Consultar usuario |
| POST | `/api/users` | Crear usuario |
| PATCH | `/api/users/:id` | Actualizar usuario |
| DELETE | `/api/users/:id` | Desactivar usuario |

## Cambios de refactor

| Antes | Después |
| --- | --- |
| Rutas temporales de debug | Rutas reales `/api/users` |
| Parseo de ID repetido | `parseIdParam` |
| Funciones de string dentro del servicio | `string.utils.ts` |
| Imports no usados | Imports limpiados |
| README desactualizado | README actualizado |

## Flujo actual

```text
Route → Controller → Service → Repository → Prisma → PostgreSQL
```

## Explicación personal

Refactorizar permite mejorar la estructura del código sin cambiar el comportamiento externo de la API. Después de este día, el proyecto queda más limpio y preparado para empezar la fase de seguridad.

## Arquitectura actual

![Esquema arquitectura actual](./images/dia-31/Esquema-arquitectura.png)

## Checklist de pruebas después del refactor

| Prueba | Resultado |
| --- | --- |
| `GET /api/health` | 200 OK |
| `GET /api/users` | 200 OK |
| `GET /api/users/1` | 200 OK |
| `GET /api/users/999` | 404 Not Found |
| `GET /api/users/abc` | 400 Bad Request |
| `POST /api/users` | 201 Created |
| `PATCH /api/users/:id` | 200 OK |
| `DELETE /api/users/:id` | 200 OK |
| `npm run build` | Sin errores |

### Prueba con POSTMAN - GET http://localhost:3000/api/health
![Prueba GET /api/health](./images/dia-31/GET_api-health.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/users
![Prueba GET /api/users](./images/dia-31/GET_api-users.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/users/1
![Prueba GET /api/users/1](./images/dia-31/GET_api-users-1.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/users/999
![Prueba GET /api/users/999](./images/dia-31/GET_api-users-999.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/users/abc
![Prueba GET /api/users/abc](./images/dia-31/GET_api-users-abc.png)

### Prueba con POSTMAN - POST http://localhost:3000/api/users
![Prueba POST /api/users](./images/dia-31/POST_api-users.png)

### Prueba con POSTMAN - PATCH http://localhost:3000/api/users/13
![Prueba PATCH /api/users/13](./images/dia-31/PATCH_api-users-13.png)

### Prueba con POSTMAN - DELETE http://localhost:3000/api/users/13
![Prueba DELETE /api/users/13](./images/dia-31/DELETE_api-users-13.png)

## Deuda técnica pendiente

A continuación se detallan los aspectos técnicos, funcionales y de arquitectura pendientes de implementar o refactorizar en futuras iteraciones del proyecto:

* **Seguridad y Control de Acceso**
  * Reemplazo del `passwordHash` temporal por una solución de cifrado robusta.
  * Implementación de un sistema de autenticación de usuarios.
  * Integración de autorización y control de acceso basado en roles (RBAC).

* **Arquitectura y Estructura del Código**
  * Separación de responsabilidades mediante la implementación de DTOs (Data Transfer Objects).
  * Refactorización de la validación de datos (transición de validación manual a un sistema automatizado/esquemas).

* **Rendimiento y Calidad**
  * Adición de sistema de paginación en los *endpoints* que devuelven colecciones de datos.
  * Configuración e implementación de tests automáticos (unitarios y/o de integración).

## Tabla de responsabilidades

| Archivo | Responsabilidad |
| :--- | :--- |
| `server.ts` | Punto de entrada de la aplicación. Configura middlewares y levanta el servidor web. |
| `user.routes.ts` | Define los *endpoints* (rutas) REST de la entidad usuario y los vincula con su controlador. |
| `user.controller.ts` | Recibe las peticiones HTTP, extrae parámetros, delega en el servicio y envía la respuesta. |
| `user.service.ts` | Contiene y ejecuta la lógica de negocio de la aplicación para la entidad usuario. |
| `user.repository.ts` | Abstrae y centraliza las consultas e interacciones directas con la base de datos. |
| `prisma.ts` | Configura y exporta la instancia única del cliente del ORM (Prisma Client). |
| `AppError.ts` | Define una clase personalizada para estructurar y centralizar el manejo de errores HTTP. |
| `parse.utils.ts` | Proporciona funciones auxiliares para la validación y conversión de tipos de datos. |
| `string.utils.ts` | Proporciona funciones auxiliares genéricas para la manipulación de cadenas de texto. |

## Preparación para seguridad

* **¿Dónde estamos guardando `passwordHash` temporal?**
  Actualmente se almacena en la base de datos (según el modelo definido en Prisma) y se gestiona temporalmente sin cifrado real dentro de la capa de servicio (`user.service.ts`).

* **¿Qué funciones se verán afectadas por `bcrypt`?**
  La lógica de negocio en los servicios (ej. `user.service.ts` o un futuro `auth.service.ts`). Específicamente:
  * La función de registro (para generar y guardar el hash de la contraseña).
  * La función de *login* (para comparar la contraseña recibida con el hash almacenado).

* **¿Qué endpoints necesitarán autenticación?**
  Todos los *endpoints* que interactúen con datos de usuarios ya registrados. (Los *endpoints* `POST /api/auth/register` y `POST /api/auth/login` se mantendrán públicos).
  * `GET /api/users`
  * `PATCH /api/users/:id`
  * `DELETE /api/users/:id`

* **¿Qué rutas deberían estar protegidas en el futuro?**
  Se deberá implementar autorización basada en roles (RBAC) o propiedad del recurso:
  * `GET /api/users`: Protegida para que solo un rol `ADMIN` pueda listar a todos los usuarios.
  * `PATCH /api/users/:id`: Protegida para que solo el propio usuario (o un `ADMIN`) pueda modificar sus datos.
  * `DELETE /api/users/:id`: Protegida para que solo un `ADMIN` (o el propio usuario) pueda eliminar la cuenta.