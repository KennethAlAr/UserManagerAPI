# Día 26 - Separar rutas

## Qué he hecho

- He empezado la fase de arquitectura por capas.
- He creado la carpeta src/routes.
- He creado health.routes.ts.
- He movido la ruta GET /api/health fuera de server.ts.
- He creado debug-prisma.routes.ts.
- He movido las rutas temporales de Prisma fuera de server.ts.
- He montado los routers usando app.use.
- He comprobado que las rutas siguen funcionando.
- He dejado server.ts más limpio.

## Archivos creados

```text
src/routes/health.routes.ts
src/routes/debug-prisma.routes.ts
```

## Estructura actual

```text
src/
  prisma.ts
  server.ts
  routes/
    health.routes.ts
    debug-prisma.routes.ts
```

## Rutas montadas

| Router | Prefijo en server.ts | Ruta interna | Método | Ruta final |
|---|---|---|---|---|
| healthRouter | `/api/health` | `/` | `GET` | `/api/health` |
| debugPrismaRouter | `/api/debug/prisma` | `/users` | `GET` | `/api/debug/prisma/users` |
| debugPrismaRouter | `/api/debug/prisma` | `/users-active` | `GET` | `/api/debug/prisma/users-active` |
| debugPrismaRouter | `/api/debug/prisma` | `/users-count` | `GET` | `/api/debug/prisma/users-count` |
| debugPrismaRouter | `/api/debug/prisma` | `/users-role/:role` | `GET` | `/api/debug/prisma/users-role/:role` |
| debugPrismaRouter | `/api/debug/prisma` | `/users/:id` | `GET` | `/api/debug/prisma/users/:id` |
| debugPrismaRouter | `/api/debug/prisma` | `/users` | `POST` | `/api/debug/prisma/users` |
| authRouter | `/api/auth` | `/debug` | `GET` | `/api/auth/debug` |

### Prueba con POSTMAN - GET http://localhost:3000/api/health 200 OK
![Prueba GET /api/debug/health 200 OK](./images/dia-26/GET_api-health.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users 200 OK
![Prueba GET /api/debug/prisma/users 200 OK](./images/dia-26/GET_api-debug-prisma-users.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-active 200 OK
![Prueba GET /api/debug/prisma/users-active 200 OK](./images/dia-26/GET_api-debug-prisma-users-active.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-count 200 OK
![Prueba GET /api/debug/prisma/users-count 200 OK](./images/dia-26/GET_api-debug-prisma-users-count.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-role/user 200 OK
![Prueba GET /api/debug/prisma/users-role/user 200 OK](./images/dia-26/GET_api-debug-prisma-users-role-user.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users-role/admin 200 OK
![Prueba GET /api/debug/prisma/users-role/admin 200 OK](./images/dia-26/GET_api-debug-prisma-users-role-admin.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/debug/prisma/users/1 200 OK
![Prueba GET /api/debug/prisma/users/1 200 OK](./images/dia-26/GET_api-debug-prisma-users-1.png)

### Prueba con POSTMAN - POST http://localhost:3000/api/debug/prisma/users-active 201 Created
![Prueba POST /api/debug/prisma/users 201 Created](./images/dia-26/POST_api-debug-prisma-users.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/auth/debug 200 OK
![Prueba GET /api/auth/debug 200 OK](./images/dia-26/GET_api-auth-debug.png)

## Explicación personal

Separar rutas permite que server.ts no tenga toda la lógica de la API. A partir de ahora, server.ts se encarga de configurar la aplicación y montar routers, mientras que los archivos de routes agrupan endpoints relacionados.

## Diagrama de rutas

![Diagrama de rutas](./images/dia-26/diagrama-rutas.png)

`server.ts` ya no define todas las rutas directamente. Ahora monta routers separados, y cada router agrupa rutas relacionadas.

## Qué hace app.use

`app.use` permite delegar el control de un conjunto de rutas a un router específico, asignándole un prefijo común. Al hacer esto, Express intercepta cualquier petición que empiece por ese prefijo y la redirige al router correspondiente, donde se evalúa el resto de la URL. Esto evita tener que repetir la misma base de la ruta en cada endpoint, manteniendo el código organizado, modular y mucho más fácil de mantener.

## Comparar antes y después

| Antes | Después |
| :--- | :--- |
| Todas las rutas estaban en `server.ts` | Las rutas están agrupadas en `src/routes` |
| `server.ts` crecía demasiado | `server.ts` queda más limpio |
| Era difícil localizar endpoints | Cada archivo agrupa rutas relacionadas |

## Preparación para controladores

Actualmente, nuestras rutas todavía mezclan la gestión de los endpoints de Express con la **lógica de negocio** y la **validación de datos** (como comprobar formatos de texto, emails o interactuar directamente con Prisma). Esto hace que los archivos de rutas sigan siendo demasiado grandes y tengan más de una responsabilidad.

Para solucionar esto, toda la lógica que no sea estrictamente el enrutamiento de la URL puede moverse a funciones independientes llamadas **controladores**. 

### ¿Qué debería hacer un controlador?
El controlador actúa como un intermediario directo entre el cliente y el resto de la aplicación. Su única tarea es:
1. **Recibir** la petición HTTP (`req`).
2. **Delegar** el trabajo llamando a la lógica necesaria (validaciones, consultas a la base de datos, etc.).
3. **Enviar** la respuesta HTTP final (`res`) con los datos o el estado correspondiente.