# Día 38 - Frontend entregado y conexión con la API

## Qué he hecho

- He arrancado PostgreSQL.
- He ejecutado el seed de datos iniciales.
- He generado Prisma Client.
- He arrancado el backend.
- He comprobado `/api/health`.
- He configurado CORS si era necesario.
- He entrado en la carpeta frontend.
- He instalado las dependencias del frontend.
- He creado o revisado `.env.local`.
- He configurado `NEXT_PUBLIC_API_URL`.
- He arrancado el frontend.
- He probado login desde la interfaz.
- He comprobado que el token se guarda en `localStorage`.
- He comprobado que el dashboard envía `Authorization`.
- He probado acceso al panel admin con USER.
- He probado acceso al panel admin con ADMIN.

## URLs usadas

| Aplicación | URL |
| --- | --- |
| Backend | `http://localhost:3000` |
| Frontend | `http://localhost:3001` |
| PostgreSQL | `localhost:5432` |

## Variable del frontend

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Cabecera de autenticación

```text
Authorization: Bearer <token>
```

## Pantallas del frontend

| Pantalla | Ruta | Objetivo |
| --- | --- |---|
| Inicio | `/` | Presentar el cliente |
| Registro | `/register` | Crear cuenta |
| Login | `/login` | Obtener token |
| Dashboard | `/dashboard` | Consultar perfil |
| Panel admin | `/admin/users` | Gestionar usuarios |

## Endpoints consumidos

| Método | Endpoint | Acceso |
| --- | --- |---|
| `POST` | `/api/auth/register` | Público |
| `POST` | `/api/auth/login` | Público |
| `GET` | `/api/users/me` | Autenticado |
| `PATCH` | `/api/users/:id` | Propio usuario o ADMIN |
| `GET` | `/api/users` | ADMIN |
| `POST` | `/api/users` | ADMIN |
| `DELETE` | `/api/users/:id` | ADMIN |

## Explicación personal

El frontend y el backend son aplicaciones distintas. El frontend realiza peticiones HTTP a la API y la API responde con JSON. Cuando una ruta está protegida, el frontend debe enviar el token JWT en la cabecera Authorization.

## Esquema Frontend

![Esquema Frontend](./images/dia-38/Esquema-frontend.png)

## Checklist de pruebas

| Prueba | Resultado |
| --- | --- |
| PostgreSQL activo | ✅ |
| Backend activo en puerto 3000 | ✅ |
| Frontend activo en puerto 3001 | ✅ |
| `/api/health` responde | ✅ |
| `.env.local` configurado | ✅ |
| Login correcto desde frontend | ✅ |
| Token guardado en localStorage | ✅ |
| Dashboard carga perfil | ✅ |
| Se envía cabecera Authorization | ✅ |
| USER recibe 403 en panel admin | ✅ |
| ADMIN accede al panel admin | ✅ |
| Logout elimina token | ✅ |

### Prueba con API - Login correcto
![Prueba con API - Login correcto](./images/dia-38/Prueba-login-correcto.png)

### Prueba con API - Token guardado en localStorage
![Prueba con API - Token guardado en localStorage](./images/dia-38/Prueba-token-guardado.png)

### Prueba con API - Dashboard carga perfil
![Prueba con API - Dashboard carga perfil](./images/dia-38/Prueba-dashboard-correcto.png)

### Prueba con API - Cabecera Authorization
![Prueba con API - Cabecera Authorization](./images/dia-38/Prueba-token-header.png)

### Prueba con API - User recibe 403 Forbidden en panel de admin
![Prueba con API - User recibe 403 Forbidden en panel de admin](./images/dia-38/Prueba-403-forbidden.png)

### Prueba con API - Admin accede al panel de admin
![Prueba con API - Admin accede al panel de admin](./images/dia-38/Prueba-panel-admin.png)

### Prueba con API - Logout elimina token
![Prueba con API - Logout elimina token](./images/dia-38/Prueba-logout.png)

## Análisis de la petición: /api/users/me

| Campo | Valor |
| :--- | :--- |
| **Método HTTP** | `GET` |
| **URL** | `http://localhost:3000/api/users/me` |
| **Status code** | `304 Not Modified` |
| **Cabecera Authorization** | `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6Ikp...` |

**Respuesta JSON:**
```json
{
    "message": "Usuario autenticado obtenido correctamente",
    "data": {
        "id": 2,
        "name": "Usuario Demo Actualizado",
        "email": "user@email.com",
        "role": "USER",
        "isActive": true,
        "createdAt": "2026-07-14T11:15:21.257Z",
        "updatedAt": "2026-07-27T09:51:18.268Z"
    }
}
```

### Análisis de petición - /api/users/me
![Análisis de petición - /api/users/me](./images/dia-38/Documentacion-peticion.png)

### Análisis de petición - Respuesta JSON
![Análisis de petición - Respuesta JSON](./images/dia-38/Documentacion-peticion-respuesta-json.png)

## Por qué la seguridad debe estar en la API

Ocultar un botón o un enlace en el frontend (como el de "Panel de Administrador") es solo una mejora en la interfaz, pero **no es una medida de seguridad real**. 

Dado que todo el código del frontend se descarga y se ejecuta en el navegador del usuario, cualquiera con conocimientos básicos puede manipularlo o ignorarlo. Si la API no está protegida internamente, un usuario malintencionado no necesita hacer clic en ningún botón de nuestra web; simplemente puede usar herramientas como Postman, la pestaña Network de las DevTools o un simple script con `fetch` para enviar la petición HTTP directamente a la ruta de la API (por ejemplo, a `/api/admin/recursos`). 

Por lo tanto, la regla de oro es:
* **El frontend** oculta botones simplemente para dar una buena experiencia de usuario y no mostrar opciones que no puede usar.
* **El backend (la API)** es el verdadero guardia de seguridad. Es el único responsable de validar el token, comprobar el rol del usuario y decidir si bloquea o permite la acción antes de tocar la base de datos.

## Preparación para pruebas de integración

**¿Qué flujos completos vamos a probar?**
Vamos a comprobar el ciclo completo de seguridad y acceso de la aplicación:
1.  **Registro y Login:** Crear un usuario nuevo y verificar que al iniciar sesión la API devuelve correctamente el token.
2.  **Rutas protegidas:** Usar ese token para intentar acceder a los datos privados del usuario (como `/api/users/me`).
3.  **Control de roles:** Intentar acceder a rutas exclusivas del panel de control con diferentes tipos de usuario para comprobar que la API bloquea a quien no corresponde.

**¿Qué errores pueden aparecer?**
Durante las pruebas de integración forzaremos que salgan estos errores para comprobar que la API responde bien:
*   **400 Bad Request:** Si enviamos un login o registro con datos incompletos.
*   **401 Unauthorized:** Si intentamos entrar a una ruta privada sin enviar el token en la cabecera, o si el token está manipulado.
*   **403 Forbidden:** Si intentamos hacer una acción de administrador sin tener los permisos necesarios.
*   **500 Internal Server Error:** Si la base de datos falla o hay un error en el código del servidor.

**¿Qué diferencia hay entre 401 y 403?**
*   **401 Unauthorized (Fallo de Autenticación):** El servidor te dice *"No sé quién eres"*. Ocurre cuando no estás logueado, no envías el token o el token ha caducado.
*   **403 Forbidden (Fallo de Autorización):** El servidor te dice *"Sé quién eres, pero no puedes pasar"*. Ocurre cuando estás perfectamente logueado (tu token es válido), pero tu rol es demasiado bajo para la acción que intentas hacer (ej. eres un usuario normal intentando borrar a otro usuario).

**¿Qué usuario sirve para probar permisos de ADMIN?**
Para probar esto necesitaremos un usuario que tenga asignado explícitamente el rol de `ADMIN` en la base de datos.

**¿Qué usuario sirve para probar restricciones de USER?**
Para esto nos sirve cualquier usuario nuevo que registremos nosotros mismos desde la aplicación, o un usuario de prueba que tenga el rol básico de `USER`. Con él comprobaremos que la API le devuelve un error 403 al intentar acceder al panel de administrador.