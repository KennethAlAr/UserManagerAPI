# Día 33 - Registro de usuarios

## Qué he hecho

- He creado auth.service.ts.
- He creado registerService.
- He creado auth.controller.ts.
- He creado registerController.
- He creado auth.routes.ts.
- He montado authRouter en server.ts.
- He creado el endpoint POST /api/auth/register.
- He validado name, email y password.
- He comprobado email duplicado.
- He usado bcrypt mediante hashPassword.
- He comprobado que el usuario se crea como USER.
- He comprobado que el usuario se crea activo.
- He comprobado que passwordHash no se devuelve al cliente.
- He probado errores de validación.
- He ejecutado npm run build.

## Endpoint creado

```text
POST /api/auth/register
```

## Body esperado

```json
{
  "name": "Usuario Nuevo",
  "email": "nuevo@email.com",
  "password": "123456"
}
```

## Respuesta correcta

```text
201 Created
```

## Reglas del registro

```text
name es obligatorio.
email es obligatorio.
password es obligatorio.
email debe tener formato válido.
password debe tener al menos 8 caracteres e incluir al menos una letra, un número y un carácter especial.
email no puede estar repetido.
password se guarda como passwordHash.
role se asigna como USER por defecto.
isActive se asigna como true por defecto.
passwordHash nunca se devuelve.
```

## Archivos creados

```text
src/routes/auth.routes.ts
src/controllers/auth.controller.ts
src/services/auth.service.ts
```

## Flujo del registro

```text
Route → Controller → Service → Repository → Prisma → PostgreSQL
```

## Diferencia entre endpoints

| Endpoint | Uso |
| --- | --- |
| `POST /api/auth/register` | Registro público de usuarios |
| `POST /api/users` | Creación de usuarios desde gestión interna |

## Explicación personal

El registro permite que un usuario cree su propia cuenta. La contraseña no se guarda en texto plano, sino que se transforma en passwordHash usando bcrypt antes de guardarse en PostgreSQL.

## Esquema `auth`

![Esquema auth](./images/dia-33/Esquema-auth.png)

## Checklist de pruebas

| Prueba | Resultado |
| --- | --- |
| `POST /api/auth/register` con datos correctos | 201 Created |
| Registro con email duplicado | 409 Conflict |
| Registro con email inválido | 400 Bad Request |
| Registro con password corta | 400 Bad Request |
| Registro con name vacío | 400 Bad Request |
| Intento de enviar `role: ADMIN` | usuario creado con `role: USER` |
| Prisma Studio muestra `role: USER` | ✅ |
| Prisma Studio muestra `isActive: true` | ✅ |
| Prisma Studio muestra `passwordHash` con bcrypt | ✅ |
| La respuesta no devuelve `passwordHash` | ✅ |
| `npm run build` funciona | ✅ |

## Diferencia entre registro y creación de usuarios

Aunque ambos *endpoints* sirven para dar de alta a una persona en el sistema, su propósito y nivel de acceso son completamente distintos:

* **`POST /api/auth/register` (Registro público):** Es la ruta abierta que utilizan los visitantes para crear su propia cuenta. No requiere autenticación previa y el sistema asigna automáticamente un rol básico de usuario por defecto. 

* **`POST /api/users` (Creación administrativa):** Es parte del CRUD interno de la aplicación y es una ruta protegida, accesible únicamente por perfiles administradores (`ADMIN`). Permitirá crear cuentas asignando manualmente roles específicos, permisos avanzados o estados concretos que un usuario normal no debería poder elegir al registrarse.

| Caso | Código esperado | Mensaje |
|---|---|---|
| Name vacío | 400 Bad Request | El nombre es obligatorio. |
| Email vacío | 400 Bad Request | El email es obligatorio. |
| Email inválido | 400 Bad Request | El formato del email no es válido. |
| Password vacía | 400 Bad Request | La contraseña es obligatoria. |
| Password corta | 400 Bad Request | La contraseña debe tener al menos 8 caracteres e incluir al menos una letra, un número y un carácter especial. |
| Email duplicado | 409 Conflict | El email ya está registrado en el sistema. |

### Respuestas sobre el endpoint de registro

* **¿Debe `register` devolver solo usuario?**
  Sí. El *endpoint* debe devolver únicamente los datos públicos de la cuenta recién creada (como el ID, nombre y email, omitiendo siempre la contraseña) para confirmar al cliente que la operación ha sido exitosa.

* **¿Debe devolver token?**
  A nivel conceptual, es muy común que un registro devuelva un token para iniciar la sesión del usuario automáticamente, pero en el estado actual del proyecto **no debe devolverlo**.

* **¿Por qué todavía no devolvemos token en el día 33?**
  Porque la lógica de seguridad aún no está implementada. En esta fase, el objetivo es garantizar que el usuario se guarda correctamente en la base de datos con las validaciones adecuadas. La emisión del token JWT se añadirá en pasos posteriores, una vez que la ruta de *login* y el sistema de generación de tokens estén construidos.

## Preparación para login

* **¿Qué necesitará el login?**
  Necesitará un *endpoint* específico para manejar la autenticación del usuario, concretamente la ruta `POST /api/auth/login`.

* **¿Qué campos enviará el usuario?**
  El usuario deberá enviar sus credenciales de acceso: el `email` y el `password` (contraseña en texto plano).

* **¿Qué debe comprobar la API?**
  Debe verificar tres cosas fundamentales: que el usuario existe en la base de datos, que la contraseña proporcionada es correcta y que la cuenta está habilitada (Usuario activo).

* **¿Qué función de `password.utils` usaremos?**
  Utilizaremos la función `comparePassword` para contrastar la contraseña enviada con el hash almacenado.

* **¿Por qué necesitaremos acceder a `passwordHash`?**
  Porque en las consultas habituales (como el registro o listar usuarios) la contraseña encriptada se oculta por seguridad. Para el login, necesitamos usar una consulta específica como `findUserByEmailWithPassword` que nos devuelva ese `passwordHash`, ya que es imprescindible para que `comparePassword` pueda hacer la comprobación matemática.