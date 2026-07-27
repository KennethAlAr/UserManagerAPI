# Día 36 - Middleware de autenticación

## Qué he hecho

- He creado la carpeta src/types.
- He creado auth.types.ts.
- He definido AuthenticatedUser.
- He definido AuthenticatedRequest.
- He añadido verifyToken en jwt.utils.ts.
- He creado la carpeta src/middlewares.
- He creado auth.middleware.ts.
- He creado authMiddleware.
- He leído la cabecera Authorization.
- He comprobado el formato Bearer.
- He verificado tokens con JWT_SECRET.
- He guardado el payload en req.user.
- He creado GET /api/auth/me.
- He protegido las rutas de /api/users.
- He probado rutas sin token.
- He probado rutas con token.
- He ejecutado npm run build.

## Cabecera usada

```text
Authorization: Bearer <token>
```

## Archivos creados

```text
src/types/auth.types.ts
src/middlewares/auth.middleware.ts
```

## Archivos modificados

```text
src/utils/jwt.utils.ts
src/controllers/auth.controller.ts
src/routes/auth.routes.ts
src/routes/user.routes.ts
```

## Middleware creado

```text
authMiddleware
```

## Qué hace el middleware

```text
Lee Authorization.
Comprueba que exista.
Comprueba que use Bearer.
Extrae el token.
Verifica el token.
Guarda el usuario autenticado en req.user.
Permite continuar con next().
```

## Ruta de prueba

```text
GET /api/auth/me
```

### Prueba con POSTMAN - GET http://localhost:3000/api/auth/me 200 OK
![Prueba GET /api/auth/me 200 OK](./images/dia-36/GET_api-auth-me.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/auth/me 401 Unauthorized SIN TOKEN
![Prueba GET /api/auth/me 401 Unauthorized SIN TOKEN](./images/dia-36/GET_api-auth-me-no-token.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/auth/me 401 Unauthorized TOKEN NO VÁLIDO
![Prueba GET /api/auth/me 401 Unauthorized TOKEN NO VÁLIDO](./images/dia-36/GET_api-auth-me-invalid-token.png)

### Prueba con POSTMAN - GET http://localhost:3000/api/auth/me 401 Unauthorized TOKEN INVENTADO
![Prueba GET /api/auth/me 401 Unauthorized TOKEN INVENTADO](./images/dia-36/GET_api-auth-me-invented-token.png)

## Rutas protegidas

```text
GET    /api/users
GET    /api/users/:id
POST   /api/users
PATCH  /api/users/:id
DELETE /api/users/:id
```

## Flujo

```text
Cliente → Authorization Bearer token → authMiddleware → req.user → controlador
```

## Explicación personal

El middleware de autenticación permite comprobar si una petición pertenece a un usuario autenticado. Si el token es válido, la API guarda sus datos en req.user y deja continuar la petición. Si el token falta o es inválido, responde con 401.

## Esquema `auth` con token

![Esquema auth con token](./images/dia-36/Esquema-auth-middleware.png)

## Checklist de pruebas

| Prueba | Resultado |
| --- | --- |
| Login devuelve token | ✅ |
| `GET /api/auth/me` sin token devuelve 401 | ✅ |
| `GET /api/auth/me` con token devuelve usuario | ✅ |
| Token sin Bearer devuelve 401 | ✅ |
| Token inventado devuelve 401 | ✅ |
| `GET /api/users` sin token devuelve 401 | ✅ |
| `GET /api/users` con token devuelve 200 | ✅ |
| `POST /api/users` con token funciona | ✅ |
| `npm run build` funciona | ✅ |

## Uso de token caducado

Tras expirar el tiempo de validez de 10 segundos, el servidor rechaza la petición al endpoint `/api/auth/me` devolviendo un error de autenticación, lo que demuestra que el token JWT caducado ya no permite el acceso a las rutas protegidas.

### Prueba con POSTMAN - GET http://localhost:3000/api/auth/me 401 Unauthorized TOKEN CADUCADO
![Prueba GET /api/auth/me 401 Unauthorized TOKEN CADUCADO](./images/dia-36/GET_api-auth-me-expired-token.png)

## Tabla de errores del middleware

| Caso | Código esperado | Mensaje / Tipo de error |
| :--- | :---: | :--- |
| No hay Authorization | `401 Unauthorized` | Token no proporcionado |
| Authorization sin Bearer | `401 Unauthorized` | Formato de token no válido |
| Bearer sin token | `401 Unauthorized` | Formato de token no válido |
| Token inventado | `401 Unauthorized` | Token inválido o caducado |
| Token caducado | `401 Unauthorized` | Token inválido o caducado |
| Token correcto | `200 OK` | Devuelve la respuesta a la petición |

## Qué es req.user

`req.user` es un objeto que creamos dentro del middleware de autenticación y adjuntamos a la petición (`req`). Guardamos ahí los datos decodificados del token JWT (como el ID del usuario) para que cualquier controlador de nuestra API que se ejecute después tenga acceso inmediato a la identidad del usuario que hace la petición, evitando tener que validar el token o consultar la base de datos repetidas veces.

## Tarea libre 4: Probar CRUD con token de USER

Tras realizar el login con las credenciales de un usuario estándar (`user@email.com`) y adjuntar el token obtenido en la cabecera, se han probado los siguientes endpoints:

*   `GET /api/users`
*   `POST /api/users`
*   `DELETE /api/users/:id`

### Prueba con POSTMAN - GET http://localhost:3000/api/users 200 OK
![Prueba GET /api/users 200 OK](./images/dia-36/GET_api-users.png)

### Prueba con POSTMAN - POST http://localhost:3000/api/users 201 Created
![Prueba POST /api/users 201 Created](./images/dia-36/POST_api-users.png)

### Prueba con POSTMAN - DELETE http://localhost:3000/api/users/28 200 OK
![Prueba DELETE /api/users/28 200 OK](./images/dia-36/DELETE_api-users-28.png)

**Resultado de la prueba:** 
Todas las peticiones funcionan correctamente y permiten realizar las acciones (leer, crear y borrar usuarios). Esto ocurre porque la API actualmente solo verifica que el usuario esté autenticado (que tenga un token válido), pero **todavía no hemos aplicado un sistema de roles**. Por lo tanto, un usuario normal tiene acceso temporal a endpoints que, en el futuro, deberán estar restringidos exclusivamente a administradores.

## Preparación para roles y permisos

* **¿Qué rutas deberían ser solo ADMIN?**
  Las rutas que exponen o modifican datos globales del sistema. Por ejemplo: `GET /api/users` (para ver el listado de todos los usuarios) y `DELETE /api/users/:id` (para eliminar a cualquier usuario).

* **¿Qué rutas podría usar un USER?**
  Las rutas relacionadas con sus propios datos o acciones comunes. Por ejemplo: `GET /api/users/me` para obtener la información de su propio perfil de usuario autenticado.

* **¿Cómo podemos comprobar el role del usuario?**
  Creando un middleware de autorización que se ejecute justo después del middleware que valida el token. Este middleware leerá el rol del usuario que hace la petición y decidirá si le permite pasar al controlador o le deniega el acceso.

* **¿Dónde está guardado el role después del middleware?**
  Queda guardado en `req.user.role`. El middleware de autenticación previo se encarga de decodificar el payload del JWT e inyectarlo en la propiedad `req.user`.

* **¿Qué código debería devolver una ruta si el usuario está autenticado pero no tiene permiso?**
  Debe devolver un código de estado **403 Forbidden**. A diferencia del 401 (no autenticado), el 403 indica que el servidor sabe quién es el usuario, pero este carece de los privilegios (roles) necesarios para ejecutar esa acción.