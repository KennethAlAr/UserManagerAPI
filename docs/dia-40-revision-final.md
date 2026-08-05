# Día 40 - Revisión final del proyecto

## Checklist de revisión del backend

| Estado | Revisión final del backend |
| :---: | :--- |
| ✅ | PostgreSQL arranca con Docker Compose. |
| ✅ | `npm run prisma:generate` termina correctamente. |
| ✅ | El seed puede ejecutarse más de una vez sin duplicar datos. |
| ✅ | `npm run build` compila. |
| ✅ | Los errores usan códigos HTTP coherentes. |
| ✅ | `passwordHash` nunca aparece en respuestas. |
| ✅ | Las rutas públicas, autenticadas y ADMIN tienen sus middlewares. |
| ✅ | CORS permite `http://localhost:3001`. |
| ✅ | La documentación menciona Prisma 7, el cliente generado y PrismaPg. |

## Checklist de revisión del frontend

| Estado | Revisión final del frontend |
| :---: | :--- |
| ✅ | Existe `frontend/.env.local`. |
| ✅ | `npm run build` compila. |
| ✅ | Registro y login muestran errores legibles. |
| ✅ | El JWT se guarda y se envía en `Authorization`. |
| ✅ | Dashboard consulta y edita el perfil. |
| ✅ | USER recibe 403 en el panel admin. |
| ✅ | ADMIN lista, crea y desactiva usuarios. |
| ✅ | Logout elimina el estado local. |
| ✅ | La interfaz se puede usar en móvil y escritorio. |

### Inicio del frontend
![Inicio del frontend](./images/dia-40/inicio-frontend.png)

### Login correcto como USER
![Login correcto como USER](./images/dia-40/inicio-user.png)

### Dashboard con el perfil
![Dashboard con el perfil](./images/dia-40/dashboard-user.png)

### Respuesta 403 del panel admin con USER
![Respuesta 403 del panel admin con USER](./images/dia-40/403-panel-admin.png)

### Tabla de usuarios con ADMIN
![Tabla de usuarios con ADMIN](./images/dia-40/panel-admin.png)

### Desactivación de un usuario
![Desactivación de un usuario](./images/dia-40/desactivacion-user.png)
![Desactivación de un usuario - prisma](./images/dia-40/desactivacion-user-prisma.png)

### Creación de un usuario
![Creación de un usuario](./images/dia-40/creacion-usuario.png)
![Creación de un usuario - prisma](./images/dia-40/creacion-usuario-prisma.png)

### Petición en Network con el token parcialmente oculto
![Petición en Network con el token parcialmente oculto](./images/dia-40/peticion-token.png)

## Demo de funcionamiento

### 1. Arrancar PostgreSQL
Levantamos el servicio de la base de datos en segundo plano mediante contenedores. Para ello, ejecutamos el siguiente comando en la terminal:
`docker compose up -d`

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/arranque-postgresql.webm" type="video/webm">
</video>

### 2. Ejecutar seed
Poblamos la base de datos con los datos de prueba iniciales. Esto lo logramos ejecutando el script de inicialización:
`npm run prisma:seed`

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/ejecutar-seed.webm" type="video/webm">
</video>

### 3. Arrancar backend y frontend
Iniciamos los servidores de desarrollo de nuestra aplicación. En dos terminales distintas, ejecutamos el comando `npm run dev`, una dentro del directorio `/UserManagerAPI` y la otra en `/UserManagerAPI_Frontend`.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/arrancar backend y frontend.webm" type="video/webm">
</video>

### 4. Login como USER
Accedemos a la interfaz web desde el navegador e iniciamos sesión introduciendo las credenciales de una cuenta con permisos estándar de usuario (USER).

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/login-usuario.webm" type="video/webm">
</video>

### 5. Ver perfil
Una vez autenticados, navegamos a la vista de perfil en el dashboard para comprobar que los datos del usuario se obtienen y renderizan correctamente desde la API.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/dashboard-usuario.webm" type="video/webm">
</video>

### 6. Intentar entrar al panel admin y comprobar 403
Con las herramientas de desarrollador del navegador abiertas en la pestaña de "Red" (Network), intentamos acceder a la ruta del panel de administración. Se observa claramente cómo el backend bloquea la petición y devuelve un código de estado HTTP `403 Forbidden`, ya que un rol USER no tiene acceso a esta sección.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/403-panel-admin.webm" type="video/webm">
</video>

### 7. Logout
Hacemos clic en el botón de cerrar sesión. Esto elimina el token JWT del estado local del frontend y nos redirige a la pantalla de inicio.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/logout.webm" type="video/webm">
</video>

### 8. Login como ADMIN
Volvemos a introducir credenciales en el formulario de login, pero esta vez utilizando una cuenta que tenga el rol de administrador (ADMIN).

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/login-admin.webm" type="video/webm">
</video>

### 9. Listar usuarios
Navegamos al panel de administración. Como ahora tenemos los permisos adecuados, el frontend realiza la petición y muestra la lista completa de usuarios registrados en el sistema.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/panel-admin.webm" type="video/webm">
</video>

### 10. Crear usuario
Utilizamos el formulario del panel para registrar a un nuevo usuario en el sistema. Para verificar que todo ha funcionado a nivel interno, abrimos Prisma Studio y comprobamos que el registro se ha insertado correctamente en la base de datos con su contraseña encriptada.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/creacion-usuario.webm" type="video/webm">
</video>

### 11. Desactivar usuario
Desde la misma lista de administración, procedemos a desactivar la cuenta de un usuario. Volvemos a revisar Prisma Studio para confirmar que el campo correspondiente a su estado se ha actualizado correctamente en la base de datos.

<video width="100%" autoplay loop muted playsinline>
  <source src="./images/dia-40/gif/desactivar-usuario.webm" type="video/webm">
</video>

## Posibles mejoras futuras

* Refresh tokens.
* Tests automáticos.
* Paginación.
* Buscador de usuarios.
* Validación con Zod.
* Mejor gestión de errores en frontend.
* Despliegue.
* Dockerizar frontend.
* Roles más avanzados.
* Cambio de contraseña.
* Recuperación de contraseña.

## Propuesta de Mejora: Implementación de Refresh Tokens

### 1. Problema que resuelve
Actualmente, el sistema utiliza un único token JWT para mantener la sesión. Esto obliga a elegir entre dos malos escenarios: si el token tiene una caducidad larga, supone un riesgo de seguridad en caso de robo; si es muy corta, la experiencia de usuario es frustrante porque se le cierra la sesión constantemente.
Los *Refresh Tokens* solucionan esto dividiendo la responsabilidad: se usa un **Access Token** de vida muy corta (ej. 15 minutos) para las peticiones diarias, y un **Refresh Token** de vida larga (ej. 7 días) que renueva el Access Token de forma silenciosa sin obligar al usuario a volver a poner su contraseña.

### 2. Cambios en el Backend
*   **Base de datos (Prisma):** Crear un nuevo modelo `RefreshToken` vinculado al modelo `User`. Esto permite almacenar los tokens activos y revocarlos (por ejemplo, si el administrador desactiva al usuario o si el usuario cierra sesión en todos los dispositivos).
*   **Modificar el Login:** El endpoint de autenticación ahora debe generar dos tokens. El Access Token se envía en el cuerpo de la respuesta (JSON), y el Refresh Token se envía incrustado en una cookie `HttpOnly` para protegerlo contra ataques XSS.
*   **Nuevo Endpoint `/auth/refresh`:** Una nueva ruta que lee la cookie del Refresh Token, verifica en Prisma que existe y no ha expirado, y devuelve un nuevo Access Token.

### 3. Cambios en el Frontend
*   **Gestión del Estado:** Actualizar la lógica del login para almacenar solo el Access Token en memoria o en el almacenamiento local.
*   **Interceptores HTTP (Axios/Fetch):** Configurar un interceptor global que "vigile" las respuestas del backend. Si el frontend recibe un error `401 Unauthorized` (token caducado), el interceptor debe pausar la petición, llamar automáticamente al nuevo endpoint `/auth/refresh`, actualizar el Access Token y reintentar la petición original sin que el usuario note ninguna interrupción.

### 4. Riesgos y Mitigaciones
*   **Condiciones de carrera (Race conditions):** Si el Access Token caduca y la vista del frontend lanza 3 peticiones simultáneas, las 3 fallarán a la vez y podrían disparar 3 intentos de refresco simultáneos. 
    * *Mitigación:* Programar un sistema de cola en el interceptor para que la primera petición fallida ponga las demás en espera hasta que se obtenga el nuevo token.
*   **Aumento de carga en base de datos:** Cada renovación requiere consultar la tabla `RefreshToken` en PostgreSQL.
    * *Mitigación:* Crear los índices adecuados en Prisma (`@@index`) para el campo del token, garantizando búsquedas ultrarrápidas.

### 5. Primera Prueba de Aceptación (Criterio de éxito)
1. Modificamos temporalmente el backend para que el Access Token caduque en solo **1 minuto**.
2. El usuario inicia sesión en la aplicación.
3. El usuario espera **61 segundos** en el Dashboard sin interactuar.
4. El usuario hace clic en "Ver perfil" (petición a una ruta protegida).
5. **Resultado esperado:** El usuario **no** es redirigido a la pantalla de login. En la pestaña *Network* de las herramientas de desarrollador se observa que la primera petición falla (401), se ejecuta silenciosamente una petición a `/refresh` (200), y se reintenta la petición del perfil obteniendo los datos con éxito (200). La interfaz carga fluidamente.