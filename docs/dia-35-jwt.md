# Día 35 - Generación de token JWT

## Qué he hecho

- He instalado jsonwebtoken.
- He instalado los tipos de jsonwebtoken para TypeScript.
- He añadido JWT_SECRET en .env.
- He añadido JWT_EXPIRES_IN en .env.
- He actualizado .env.example.
- He creado jwt.utils.ts.
- He creado generateToken.
- He modificado loginService para generar token.
- He añadido userId, email y role al payload.
- He comprobado que passwordHash no se mete en el token.
- He probado login correcto con USER.
- He probado login correcto con ADMIN.
- He comprobado que el login incorrecto no devuelve token.
- He ejecutado npm run build.

## Dependencias instaladas

```bash
npm install jsonwebtoken
npm install -D @types/jsonwebtoken
```

## Variables de entorno añadidas

```env
JWT_SECRET="cambia_esta_clave_en_produccion"
JWT_EXPIRES_IN="1h"
```

## Archivo creado

```text
src/utils/jwt.utils.ts
```

## Función creada

```ts
generateToken(payload)
```

## Payload del token

```ts
{
  userId: user.id,
  email: user.email,
  role: user.role
}
```

## Regla de seguridad

```text
El token no debe contener password ni passwordHash.
```

## Respuesta de login actualizada

```json
{
  "message": "Login correcto",
  "data": {
    "user": {
      "id": 2,
      "email": "user@email.com",
      "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

## Explicación personal

JWT permite que el servidor entregue un token firmado tras un login correcto. Ese token podrá usarse más adelante para acceder a rutas protegidas.

## Estructura JWT

![Estructura JWT](./images/dia-35/Estructura-jwt.png)

## Checklist de pruebas

| Prueba | Resultado |
| --- | --- |
| `jsonwebtoken` instalado | ✅ |
| `@types/jsonwebtoken` instalado | ✅ |
| `JWT_SECRET` configurado | ✅ |
| `JWT_EXPIRES_IN` configurado | ✅ |
| `jwt.utils.ts` creado | ✅ |
| Login correcto devuelve token | ✅ |
| Login incorrecto no devuelve token | ✅ |
| Token contiene tres partes separadas por puntos | ✅ |
| Token no contiene passwordHash | ✅ |
| `npm run build` funciona | ✅ |

## Payload del JWT

El payload del JWT incluye únicamente `userId`, `email` y `role` para mantener el token ligero y proporcionar la información imprescindible de identificación y control de acceso (RBAC) en cada petición. Se excluyen deliberadamente `password` y `passwordHash` por seguridad, ya que los JWT solo están codificados en Base64 y cualquier persona con acceso al token podría leerlos. Asimismo, se omiten el nombre completo y el resto de los datos del usuario para evitar sobrecargar el tamaño del token en el tráfico de red y prevenir que la información quede desactualizada si el usuario modifica su perfil en la base de datos.

### Configuración de la duración del Token

La duración y expiración de los JWT está desacoplada del código fuente y se gestiona dinámicamente mediante la variable de entorno `JWT_EXPIRES_IN`. Esto permite modificar el tiempo de vida útil del token según el entorno (desarrollo, pruebas o producción) sin necesidad de recompilar o modificar la lógica de la aplicación.

#### Verificación de cambio dinámico:

1. **Prueba con expiración corta (10m):**
   Se modifica la variable en el archivo `.env`:
   ```env
   JWT_EXPIRES_IN="10m"
   ```
   Se reinicia el servidor y se genera un nuevo token con una validez reducida a 10 minutos.

2. **Restablecimiento a valor por defecto (1h):**
   
   Una vez verificada la expiración, se restaura el valor habitual de producción:
   ```env
   JWT_EXPIRES_IN="1h"
   ```

## Preparación para middleware de autenticación

Para proteger las rutas privadas de la API, el cliente y el servidor interactuarán mediante el siguiente flujo de autenticación:

* **Envío del token por el cliente:** El cliente adjuntará el token JWT en cada petición HTTP a las rutas protegidas.
* **Cabecera HTTP utilizada:** Se utilizará la cabecera estándar `Authorization`.
* **Formato del header:** El valor debe seguir el esquema *Bearer Authentication*, con la estructura `Authorization: Bearer <token>`.
* **Procesamiento en la API:** El middleware extraerá el token de la cabecera, eliminará el prefijo `Bearer ` y validará su firma y expiración mediante `jwt.verify`. Si es válido, decodificará el payload y lo adjuntará al objeto de la petición (`req.user`) para que las siguientes funciones tengan acceso a los datos del usuario autenticado (`userId`, `email`, `role`).
* **Manejo de errores (Falta o Invalidez):** Si el token no se proporciona en la cabecera, está caducado o su firma es inválida, la API interrumpirá la petición inmediatamente devolviendo una respuesta con código de estado **`401 Unauthorized`** y un mensaje descriptivo del error.