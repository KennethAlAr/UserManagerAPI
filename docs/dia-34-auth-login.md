# Día 34 - Login de usuarios

## Qué he hecho

- He creado findUserByEmailWithPassword en el repositorio.
- He creado un selector interno que incluye passwordHash.
- He creado loginService.
- He usado comparePassword para comprobar contraseñas.
- He comprobado si el usuario existe.
- He comprobado si la contraseña es correcta.
- He comprobado si el usuario está activo.
- He creado loginController.
- He añadido POST /api/auth/login.
- He probado login correcto con USER.
- He probado login correcto con ADMIN.
- He probado password incorrecta.
- He probado email inexistente.
- He probado usuario inactivo.
- He comprobado que passwordHash no se devuelve.
- He ejecutado npm run build.

## Endpoint creado

```text
POST /api/auth/login
```

## Body esperado

```json
{
  "email": "user@email.com",
  "password": "user123"
}
```

## Respuesta correcta

```text
200 OK
```

## Respuesta aproximada

```json
{
  "message": "Login correcto",
  "data": {
    "user": {
      "id": 2,
      "name": "Usuario Demo",
      "email": "user@email.com",
      "role": "USER",
      "isActive": true
    }
  }
}
```

## Reglas del login

```text
email es obligatorio.
password es obligatoria.
email debe tener formato válido.
Si el email no existe, se devuelven credenciales inválidas.
Si la password no coincide, se devuelven credenciales inválidas.
Si el usuario está inactivo, no puede iniciar sesión.
passwordHash se usa internamente, pero nunca se devuelve.
Todavía no se genera JWT.
```

## Flujo del login

```text
Route → Controller → Service → Repository → Prisma → PostgreSQL
```

## Función especial del repositorio

```text
findUserByEmailWithPassword
```

Esta función permite leer passwordHash internamente para comparar la contraseña con bcrypt.

## Explicación personal

El login comprueba que un usuario existe, que la contraseña enviada coincide con el hash guardado y que la cuenta está activa. Aunque el backend lee passwordHash internamente, nunca lo devuelve al cliente.

## Esquema login

![Esquema login](./images/dia-34/Esquema-login.png)

## Checklist de pruebas

| Prueba | Resultado |
| --- | --- |
| Login correcto con USER | 200 OK |
| Login correcto con ADMIN | 200 OK|
| Password incorrecta | 401 Unauthorized |
| Email inexistente | 401 Unauthorized |
| Usuario inactivo | 403 Forbidden|
| Email inválido | 400 Bad Request |
| Email vacío | 400 Bad Request |
| Password vacía | 400 Bad Request |
| La respuesta no devuelve passwordHash | ✅ |
| `npm run build` funciona | ✅ |

## Por qué usamos credenciales inválidas

Por motivos de seguridad, cuando un intento de inicio de sesión falla, es fundamental no especificar si el error está en el correo o en la contraseña. 

Si mostramos mensajes concretos como **"El email no existe"** o **"La contraseña es incorrecta"**, estamos regalando información muy valiosa a un posible atacante. Por ejemplo, al decir "El email no existe", le estamos confirmando indirectamente qué correos están registrados en nuestra base de datos y cuáles no. De igual forma, si el sistema responde "Contraseña incorrecta", el atacante ya sabe que ese correo es válido y puede centrarse en adivinar la clave.

Al utilizar un mensaje genérico y ambiguo como "Usuario o contraseña inválidos", evitamos dar pistas de más. De esta forma, alguien que intente entrar con una cuenta que no es suya no podrá usar nuestro propio sistema para verificar qué emails existen, protegiendo así la privacidad de los usuarios.

### Prueba con POSTMAN - POST http://localhost:3000/api/auth/login
![Prueba POST /api/auth/login](./images/dia-34/POST_api-auth-login.png)

## Tarea libre 4: Revisar función findUserByEmailWithPassword

**¿Por qué necesitamos una función que sí lea passwordHash?**
Necesitamos recuperar el `passwordHash` de la base de datos exclusivamente para el proceso de inicio de sesión (login). Cuando un usuario intenta entrar, el backend necesita traer ese hash guardado para compararlo (bcrypt) con la contraseña que el usuario acaba de escribir, y así verificar si es correcta.

**¿Por qué esa función no debe usarse para respuestas normales?**
Porque en las respuestas habituales (como ver un perfil de usuario, cargar un panel de control o mostrar una lista de clientes) solo necesitamos datos seguros como el nombre, el email o el rol. Utilizar una función que incluye la contraseña cifrada para operaciones comunes es una mala práctica, ya que aumenta el riesgo de que esa información tan sensible se filtre por error en otra parte del código.

**¿Qué pasaría si devolviéramos passwordHash al cliente?**
Estaríamos creando una brecha de seguridad muy grave. El cliente (ya sea un navegador web o una app) no necesita esa información para funcionar. Si la enviamos en la respuesta, cualquier persona malintencionada que intercepte el tráfico o inspeccione los datos recibidos en el frontend se haría con los hashes. Con esos hashes en su poder, un atacante podría usar ataques de fuerza bruta o diccionarios para descifrarlos y descubrir las contraseñas reales de los usuarios.

## Preparación para JWT

**¿Qué debería devolver el login además del usuario?**
Además de los datos públicos del usuario (como el nombre o el correo), el inicio de sesión debe devolver el propio **token JWT**. Este token será el "pase de acceso" que el cliente (frontend o app) deberá guardar y enviar en sus próximas peticiones para demostrar que está autenticado.

**¿Qué datos mínimos debería contener un token?**
El contenido del token (su carga útil o *payload*) debe tener la información justa para identificar al usuario y saber qué permisos tiene, sin sobrecargar la red ni exponer datos innecesarios. Como mínimo, debería contener el **`id`** del usuario, su **`email`** y su **`role`** (para gestionar si es administrador o un usuario normal).

**¿Por qué no debemos meter passwordHash en el token?**
Porque los tokens JWT están codificados en Base64, pero **no están encriptados**. Cualquier persona que tenga acceso al token puede descodificarlo fácilmente y leer lo que hay dentro. Si incluimos el `passwordHash`, se lo estaríamos entregando en bandeja a un posible atacante, comprometiendo gravemente la seguridad.

**¿Dónde guardaremos JWT_SECRET?**
La clave secreta (**`JWT_SECRET`**) que usamos para firmar y verificar los tokens nunca debe estar en el código fuente. Se debe guardar de forma segura en las variables de entorno del servidor, normalmente dentro de un archivo `.env` que no se sube al repositorio.

**¿Qué duración podría tener el token?**
Por seguridad, un token nunca debe ser eterno. Si alguien lo roba, queremos que deje de ser válido lo antes posible. Para esto usamos la propiedad **`expiresIn`**. Una duración típica y recomendada suele ser corta, como de 1 hora ("1h") o quizás 24 horas, dependiendo de lo crítica que sea la aplicación.