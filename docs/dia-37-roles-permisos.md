# Día 37 - Roles y permisos

## Qué he hecho

- He diferenciado autenticación y autorización.
- He creado role.middleware.ts.
- He creado requireRole.
- He creado requireSelfOrAdmin.
- He protegido GET /api/users para ADMIN.
- He protegido POST /api/users para ADMIN.
- He protegido DELETE /api/users/:id para ADMIN.
- He permitido GET /api/users/:id al ADMIN o al propio usuario.
- He permitido PATCH /api/users/:id al ADMIN o al propio usuario.
- He creado GET /api/users/me.
- He evitado que USER pueda cambiar isActive.
- He probado rutas con token de ADMIN.
- He probado rutas con token de USER.
- He comprobado respuestas 401 y 403.
- He ejecutado npm run build.

## Roles del proyecto

```text
USER
ADMIN
```

## Reglas de permisos

| Ruta | Permiso |
| --- | --- |
| `GET /api/users` | Solo ADMIN |
| `POST /api/users` | Solo ADMIN |
| `GET /api/users/me` | Usuario autenticado |
| `GET /api/users/:id` | ADMIN o el propio usuario |
| `PATCH /api/users/:id` | ADMIN o el propio usuario |
| `DELETE /api/users/:id` | Solo ADMIN |

## Middlewares creados

```text
requireRole
requireSelfOrAdmin
```

## Diferencia entre 401 y 403

| Código | Significado |
| --- | --- |
| 401 | No autenticado |
| 403 | Autenticado, pero sin permiso |

## Flujo de seguridad

```text
authMiddleware → req.user → middleware de permisos → controlador
```

## Explicación personal

Autenticación significa comprobar quién es el usuario mediante un token. Autorización significa comprobar si ese usuario tiene permiso para realizar una acción concreta.

## Esquema de middleware de autorización

![Esquema de middleware de autorización](./images/dia-37/Esquema-autorization-middleware.png)

## Checklist de pruebas

| Prueba | Resultado |
| --- | :---: |
| ADMIN puede hacer `GET /api/users` | ✅ |
| USER no puede hacer `GET /api/users` | ✅ |
| ADMIN puede hacer `POST /api/users` | ✅ |
| USER no puede hacer `POST /api/users` | ✅ |
| USER puede hacer `GET /api/users/me` | ✅ |
| USER puede consultar su propio ID | ✅ |
| USER no puede consultar otro ID | ✅ |
| USER puede actualizar su nombre | ✅ |
| USER no puede cambiar `isActive` | ✅ |
| USER no puede hacer `DELETE /api/users/:id` | ✅ |
| ADMIN puede hacer `DELETE /api/users/:id` | ✅ |
| `npm run build` funciona | ✅ |

## Tabla de permisos

| Ruta | Sin token | Token USER | Token ADMIN |
| :--- | :---: | :---: | :---: |
| `GET /api/users` | ❌ | ❌ | ✅ |
| `POST /api/users` | ❌ | ❌ | ✅ |
| `GET /api/users/me` | ❌ | ✅ | ✅ |
| `GET /api/users/1` | ❌ | ✅/❌* | ✅ |
| `PATCH /api/users/2` | ❌ | ✅/❌* | ✅ |
| `DELETE /api/users/2` | ❌ | ❌ | ✅ |

> *Nota: Un usuario estándar (USER) tiene acceso permitido a las rutas específicas con `/:id` única y exclusivamente si el ID de la URL coincide con su propio identificador. Si intenta consultar o modificar el perfil de cualquier otro usuario, el acceso será denegado.*

## 401 frente a 403

La diferencia principal radica en si el servidor sabe quién eres (identidad) o si sabe lo que puedes hacer (privilegios):

*   **401 Unauthorized (No autenticado):** Es un problema de identidad. El servidor te rechaza porque no sabe quién eres. Esto ocurre cuando no envías un token, o el token que envías es inválido, está mal formado o ha caducado.
*   **403 Forbidden (Sin permiso):** Es un problema de autorización. El servidor sabe perfectamente quién eres (has enviado un token válido y estás autenticado), pero tu rol no tiene los permisos necesarios para realizar esa acción (por ejemplo, un perfil `USER` intentando acceder a una ruta exclusiva para `ADMIN`).

## Probar actualización de otro usuario

Al intentar modificar el perfil de otro usuario mediante la ruta `PATCH /api/users/1` usando un token con rol `USER`, el servidor rechaza la petición devolviendo un estado **403 Forbidden** con el mensaje *"No tienes permiso para acceder a este usuario"*, confirmando que la restricción de modificar perfiles ajenos funciona correctamente.

### Prueba con POSTMAN - PATCH http://localhost:3000/api/users/1 403 Forbidden
![Prueba PATCH /api/users/1 403 Forbidden](./images/dia-37/PATCH_api-users-2_Forbidden.png)

## Probar creación de un usuario nuevo

Al realizar una petición a la ruta `POST /api/users` con un token de `USER`, la solicitud falla y devuelve el mensaje *"No tienes permiso para realizar esta acción"*, debido a que la creación de nuevas cuentas es un privilegio exclusivo de los usuarios con rol `ADMIN`.

### Prueba con POSTMAN - POST http://localhost:3000/api/users 403 Forbidden
![Prueba POST /api/users 403 Forbidden](./images/dia-37/POST_api-users_Forbidden.png)

## Preparación para conexión con frontend

* **¿Qué endpoints necesitará consumir el frontend?**
  Necesitará consumir endpoints de autenticación (`POST /api/auth/register`, `POST /api/auth/login`), los de consulta del propio perfil (`GET /api/users/me`) y las operaciones CRUD del panel de administración (`GET /api/users`).

* **¿Qué URL base tendrá la API?**
  Dependiendo del puerto local configurado, la URL base compartida será algo como `http://localhost:3000/api`.

* **¿Qué endpoints son públicos?**
  Las rutas de entrada a la aplicación que no requieren estar autenticado, concretamente el registro (`POST /api/auth/register`) y el inicio de sesión (`POST /api/auth/login`).

* **¿Qué endpoints requieren token?**
  Cualquier ruta protegida que maneje información privada, como `GET /api/users/me` o las rutas CRUD de usuarios. El frontend deberá inyectar el token en cada petición usando la cabecera HTTP `Authorization: Bearer <token>`.

* **¿Qué endpoints requieren ADMIN?**
  Aquellos que permiten ver o modificar datos de todo el sistema, como listar a todos los usuarios registrados (`GET /api/users`) o eliminarlos.

* **¿Dónde se guardará el token en el cliente?**
  El frontend deberá almacenar el token devuelto tras el login en el `localStorage` del navegador o en una cookie, para poder recuperarlo e insertarlo en las cabeceras de las peticiones futuras.