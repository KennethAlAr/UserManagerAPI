# Día 32 - Contraseñas seguras con bcrypt

## Qué he hecho

- He instalado bcrypt.
- He instalado los tipos de bcrypt para TypeScript.
- He creado password.utils.ts.
- He creado hashPassword.
- He creado comparePassword.
- He sustituido passwordHash temporal por un hash real.
- He actualizado createUserService.
- He actualizado el seed para generar hashes reales.
- He ejecutado el seed.
- He comprobado los hashes en Prisma Studio.
- He creado un usuario desde la API y he comprobado que se guarda con hash bcrypt.
-

## Dependencias instaladas

```bash
npm install bcrypt
npm install -D @types/bcrypt
```

## Archivo creado

```text
src/utils/password.utils.ts
```

## Funciones creadas

```ts
hashPassword(password)
comparePassword(password, passwordHash)
```

## Diferencia entre password y passwordHash

| Campo | Significado |
| --- | --- |
| `password` | Contraseña que llega en la petición |
| `passwordHash` | Hash seguro que se guarda en la base de datos |

## Regla de seguridad

```text
La contraseña en texto plano nunca se guarda.
passwordHash nunca se devuelve al cliente.
```

## Cambios en el seed

Los usuarios iniciales ya no usan valores temporales como:

```text
hash_temporal_admin123
```

Ahora usan hashes reales generados con bcrypt.

## Explicación personal

bcrypt permite convertir una contraseña en un hash seguro antes de guardarla. De esta forma, aunque alguien accediera a la base de datos, no vería la contraseña original.

## Esquema Bcrypt

![Esquema Bcrypt](./images/dia-32/Esquema-bcrypt.png)

## Checklist de comprobación

| Prueba | Resultado |
| --- | --- |
| `npm install bcrypt` ejecutado | ✅ |
| `password.utils.ts` creado | ✅ |
| `createUserService` usa `hashPassword` | ✅ |
| El seed usa bcrypt | ✅ |
| `npm run prisma:seed` funciona | ✅ |
| Prisma Studio muestra hashes reales | ✅ |
| `POST /api/users` crea usuario con hash real | ✅ |
| La respuesta no incluye `passwordHash` | ✅ |
| `npm run build` funciona | ✅ |

## Por qué no guardamos password

Guardar contraseñas en texto plano es un fallo crítico de seguridad que expone las cuentas de los usuarios ante cualquier filtración de la base de datos. Al almacenar únicamente un `passwordHash` (como los generados con bcrypt), transformamos la contraseña real en una cadena de texto irreversible. De esta forma, garantizamos que ni los desarrolladores, ni los administradores, ni posibles atacantes puedan conocer la contraseña original, protegiendo la privacidad del usuario incluso si el sistema se ve comprometido.

## Prueba de validación de contraseñas (`comparePassword`)

Para garantizar que el sistema de autenticación funciona correctamente, se ha implementado un script de depuración que simula el flujo de inicio de sesión de un usuario.

```ts
import { comparePassword, hashPassword } from "./utils/password.utils";

async function main() {
  const password = "123456";
  const hash = await hashPassword(password);

  console.log("Password:", password);
  console.log("Hash:", hash);

  const isCorrect = await comparePassword("123456", hash);
  const isIncorrect = await comparePassword("otra-password", hash);

  console.log("Coincide password correcta:", isCorrect);
  console.log("Coincide password incorrecta:", isIncorrect);
}

main();
```

El script realiza los siguientes pasos:
1. **Generación:** Crea un hash seguro a partir de una contraseña de prueba en texto plano (`"123456"`).
2. **Validación exitosa:** Utiliza la función `comparePassword` para evaluar la contraseña original contra el hash generado. Retorna `true`, confirmando que el sistema autorizará el acceso con las credenciales correctas.
3. **Validación fallida:** Evalúa una contraseña errónea (`"otra-password"`) contra el mismo hash. Retorna `false`, confirmando que el sistema rechazará intentos de acceso inválidos.

Esta prueba demuestra que la encriptación y posterior lectura de las contraseñas operan de forma segura y cumplen con los requisitos para la autenticación de usuarios.

### Documentación de encriptación en consola

![Documentación de encriptación en consola](./images/dia-32/Documentacion-encriptacion.png)

## Preparación para registro

**¿Qué diferencia habrá entre POST /api/users y POST /api/auth/register?**
El endpoint `POST /api/users` es una ruta administrativa (CRUD) que permite crear usuarios asignando manualmente cualquier rol o estado. En cambio, `POST /api/auth/register` es una ruta pública para que los nuevos usuarios se den de alta por sí mismos, aplicando reglas de negocio estrictas.

**¿Debe /api/auth/register devolver passwordHash?**
No. Por seguridad, el `passwordHash` jamás debe exponerse en las respuestas de la API. Solo debe usarse de forma interna en el servidor para validar el acceso.

**¿Qué campos necesitará el registro?**
El cliente solo deberá proporcionar tres datos en el cuerpo de la petición: `name`, `email` y `password`. El sistema se encargará de encriptar la contraseña y asignará automáticamente los valores por defecto: el rol como `USER` y el estado `isActive` como `true`.

**¿Qué pasará si el email ya existe?**
La base de datos debe impedir la creación del usuario. La API atrapará este error y devolverá una respuesta de error al cliente (generalmente un código HTTP 409 Conflict), indicando que el correo electrónico ya se encuentra registrado.