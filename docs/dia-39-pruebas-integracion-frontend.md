# Día 39 - Pruebas de integración desde el frontend

## Qué he hecho

- He arrancado PostgreSQL.
- He ejecutado el seed.
- He arrancado el backend.
- He arrancado el frontend.
- He probado registro desde el frontend.
- He probado email duplicado.
- He probado login como USER.
- He probado login como ADMIN.
- He probado login con usuario inactivo.
- He comprobado el token en localStorage.
- He comprobado la cabecera Authorization en Network.
- He probado el dashboard.
- He editado mi nombre desde el frontend.
- He comprobado persistencia en Prisma Studio.
- He probado panel admin con USER.
- He probado panel admin con ADMIN.
- He creado un usuario como ADMIN.
- He desactivado un usuario como ADMIN.
- He probado logout.
- He probado una ruta protegida sin token.
- He distinguido códigos 400, 401, 403 y 409.

## Idea principal

```text
Una prueba de integración comprueba que varias piezas del proyecto funcionan correctamente cuando trabajan juntas.
```

## Flujo probado

```text
Frontend → API → JWT → permisos → Prisma → PostgreSQL
```

## Códigos trabajados

| Código | Significado | Ejemplo |
| --- | --- |---|
| `400` | Datos incorrectos | Email inválido |
| `401` | No autenticado | Falta token |
| `403` | Sin permiso | USER intenta listar usuarios |
| `409` | Conflicto | Email duplicado |

## Usuarios usados

| Email | Rol | Uso |
| --- | --- |---|
| `user@email.com` | USER | Probar usuario normal |
| `admin@email.com` | ADMIN | Probar administración |
| `inactive@email.com` | USER inactivo | Probar bloqueo de login |

## Evidencias recogidas

| Prueba | Usuario usado | Endpoint | Código esperado | Código obtenido | Resultado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Registro nuevo | Nuevo | POST /api/auth/register | 201 | 201 | Usuario nuevo |
| Email duplicado | Nuevo | POST /api/auth/register | 409 | 409 | Registro fallido |
| Login USER | user@email.com | POST /api/auth/login | 200 | 200 | Usuario conectado |
| Login ADMIN | admin@email.com | POST /api/auth/login | 200 | 200 | Administrador conectado |
| Login inactivo | inactive@email.com | POST /api/auth/login | 403 | 403 | Usuario no conectado |
| Ver perfil | USER | GET /api/users/me | 200 | 200 | Información del usuario |
| Panel admin con USER | USER | GET /api/users | 403 | 403 | Petición denegada |
| Panel admin con ADMIN | ADMIN | GET /api/users | 200 | 200 | Información del panel de administrador |
| Crear usuario admin | ADMIN | POST /api/users | 201 | 201 | Usuario nuevo |
| Ruta sin token | Sin sesión | GET /api/users/me | 401 | 401 | Petición denegada |

## Explicación personal

Hoy he usado el frontend como punto de entrada para comprobar que todas las capas funcionan juntas. No basta con que la pantalla muestre datos; también hay que revisar códigos HTTP, cabeceras, respuestas JSON y persistencia en base de datos.

## Esquema integración

![Esquema integración](./images/dia-39/Esquema-integracion.png)

## Matriz de pruebas

| Acción | Endpoint | Rol necesario | Resultado con USER | Resultado con ADMIN |
| --- | --- |---| --- | --- |
| Registro | `POST /api/auth/register` | Público | `201` | `201` |
| Login | `POST /api/auth/login` | Público | `200` + JWT | `200` + JWT |
| Ver perfil | `GET /api/users/me` | Autenticado | `200` | `200` |
| Editar nombre | `PATCH /api/users/:id` | Propio o ADMIN | `200` si es propio | `200` |
| Listar usuarios | `GET /api/users` | ADMIN | `403` | `200` |
| Crear usuario | `POST /api/users` | ADMIN | `403` | `201` |
| Desactivar usuario | `DELETE /api/users/:id` | ADMIN | `403` | `200` |
| Ruta sin token | `GET /api/users/me` | Autenticado | `401` | `401` |

## Matriz de pruebas negativas

| Prueba negativa | Resultado esperado | Resultado obtenido |
| :--- | :--- | :--- |
| Registro con **contraseña demasiado corta** | 400 (Bad Request) - Mensaje de error de validación indicando la longitud mínima. | 400 |
| Registro o Login con **email inválido** | 400 (Bad Request) - Mensaje de error de validación de formato de email. | 400 |
| Buscar o actualizar usuario con un **ID inexistente** | 404 (Not Found) - Mensaje indicando que el usuario no existe en la base de datos. | 404 |
| Petición POST con el **body vacío** | 400 (Bad Request) - Mensaje de error indicando que faltan campos requeridos. | 400 |
| Modificar campo **isActive con rol USER** | 403 (Forbidden) - Acceso denegado por falta de permisos (solo ADMIN debería poder). | 403 |
| Acceder a ruta protegida con **token inventado** o malformado | 401 (Unauthorized) - Mensaje de error indicando que el token es inválido o ha expirado. | 401 |

### Prueba de Seguridad: Modificación de estado de cuenta (isActive) por usuario regular

**Pasos de la prueba:**
1. **Autenticación:** Iniciar sesión con credenciales de usuario estándar (`user@email.com`).
2. **Acción:** Enviar una petición (PUT/PATCH) al endpoint de actualización de usuario intentando modificar el estado de la cuenta.
   * **Body enviado:**
     ```json
     {
       "isActive": false
     }
     ```

**Resultado esperado:**
* **Código HTTP:** `403 Forbidden`
* **Comportamiento:** La API debe rechazar la petición y no alterar el estado del usuario en la base de datos.

**¿Por qué esta acción debe estar reservada para ADMIN?**

La modificación del campo `isActive` representa una alteración crítica en el ciclo de vida y los privilegios de una cuenta. Reservar esta acción exclusivamente al rol `ADMIN` es fundamental por las siguientes razones de seguridad (basadas en el principio de mínimo privilegio y RBAC - *Role-Based Access Control*):

1. **Prevención de escalada de privilegios y evasión de bloqueos:** Si el endpoint permite modificar este campo, un usuario malintencionado que haya sido previamente suspendido o baneado (`isActive: false`) podría interceptar o forzar una petición con `{"isActive": true}` para reactivar su propia cuenta sin autorización.
2. **Integridad de auditorías y administración:** La desactivación o suspensión de cuentas suele estar ligada a normativas internas, revisiones de seguridad o impagos. Permitir que un usuario manipule su propio estado rompe la cadena de control administrativo.
3. **Separación de responsabilidades:** La edición del perfil (como cambiar el nombre, avatar o preferencias) es responsabilidad del usuario, pero el estado operativo de la cuenta a nivel de sistema es estricta responsabilidad de la administración de la plataforma. Cualquier intento de un rol `USER` de inyectar este campo en el *body* debe ser filtrado o rechazado de plano.

### Prueba de Seguridad: Acceso con Token Inválido o Falsificado

**Pasos de la prueba:**
1. **Selección:** Elegir cualquier endpoint protegido de la API que requiera sesión iniciada (por ejemplo, `GET /api/users/me`).
2. **Acción:** En la configuración de la petición HTTP, modificar la cabecera de autorización. Eliminar el token legítimo obtenido previamente durante el login y reemplazarlo por una cadena de texto aleatoria.
   * **Cabecera enviada:**
     ```http
     Authorization: Bearer token_inventado
     ```

**Resultado esperado:**
* **Código HTTP:** `401 Unauthorized`
* **Comportamiento:** La API debe interceptar la petición en el middleware de autenticación, denegar el acceso inmediatamente sin llegar al controlador del endpoint, y devolver un mensaje de error genérico (ej. "Token inválido" o "No autorizado").

**¿Por qué es crucial validar y rechazar tokens inventados?**

Esta prueba asegura que el mecanismo de protección de rutas de la API funciona correctamente y es robusto frente a intrusiones:

1. **Verificación de firma (Integridad):** En sistemas basados en JWT (JSON Web Tokens), el servidor emite tokens firmados criptográficamente con una clave secreta que solo él conoce. Un token inventado fallará automáticamente esta validación de firma, demostrando que el middleware no solo comprueba la existencia de la cabecera, sino su legitimidad.
2. **Control de acceso estricto:** Garantiza que el acceso a datos sensibles o acciones destructivas esté bloqueado por defecto. Si el sistema dejara pasar un token malformado, expondría la aplicación a vulnerabilidades de divulgación de información o manipulación de datos.
3. **Manejo correcto de errores:** Un token inventado debe devolver un `401 Unauthorized` (falta de credenciales válidas) y no provocar un error interno del servidor (`500 Internal Server Error`) por intentar decodificar una cadena que no tiene la estructura correcta (como las tres partes separadas por puntos de un JWT). Esto demuestra resiliencia en el código.

### Preparación para demo final

* **Flujo:** Registro -> Login -> Uso del token en ruta protegida.
* **Usuario:** Un `USER` estándar primero, para mostrar el uso normal de la API.
* **Error:** El `403 Forbidden` al intentar modificar el campo `isActive` o ver la lista completa de usuarios siendo `USER`.
* **Captura:** La respuesta de Postman mostrando un Login exitoso (`200 OK`) con el token devuelto.
* **Comandos:** `npm install`, configurar el archivo `.env`, levantar base de datos (ej. `npx prisma db push`) y `npm run dev`.