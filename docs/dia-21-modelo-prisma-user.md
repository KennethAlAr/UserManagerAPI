# Día 21 - Modelo Prisma User

## Qué he hecho

- He abierto el archivo prisma/schema.prisma.
- He añadido el enum Role.
- He definido el modelo User.
- He marcado id como clave primaria.
- He marcado email como único.
- He añadido passwordHash.
- He definido role con valor por defecto USER.
- He definido isActive con valor por defecto true.
- He añadido createdAt y updatedAt.
- He validado el esquema con Prisma.
- He generado Prisma Client.

## Modelo definido

```prisma
enum Role {
  USER
  ADMIN
}

model User {
  id           Int      @id @default(autoincrement())
  name         String
  email        String   @unique
  passwordHash String
  role         Role     @default(USER)
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}
```

## Explicación de campos

| Campo | Explicación |
| :--- | :--- |
| `id` | Identificador único del usuario |
| `name` | Nombre visible |
| `email` | Email único |
| `passwordHash` | Hash de la contraseña |
| `role` | Rol del usuario |
| `isActive` | Indica si la cuenta está activa |
| `createdAt` | Fecha de creación |
| `updatedAt` | Fecha de última modificación |

## Comandos usados

```bash
npx prisma validate
npx prisma generate
```

## Explicación personal

El modelo User en Prisma representa cómo se guardarán los usuarios en la base de datos. Todavía no hemos creado la tabla real, pero ya hemos definido su estructura principal.

## Atributos usados en el modelo

- **`@id` (Clave primaria)**: Es el identificador único de cada registro en la tabla. Sirve para encontrar o modificar un elemento específico sin equivocarse.
- **`@default` (Valor por defecto)**: Asigna un valor automático si no envías ninguno al crear el registro (por ejemplo, poner la fecha actual o iniciar un contador en 0).
- **`@unique` (Valor único)**: Garantiza que no existan dos registros con el mismo dato en esa columna (ideal para correos electrónicos o nombres de usuario).
- **`@updatedAt` (Actualización automática)**: Prisma actualiza este campo por ti con la fecha y hora exacta cada vez que modificas algún dato de ese registro.

### Enum Role

- **Evita errores tipográficos**: Si intentas guardar `"ADIMN"`, `"usr"` o `"ADMIN "` (con un espacio), el `enum` bloquea el registro. Con texto libre, la base de datos guardaría la errata.
- **Seguridad estricta**: Impide que alguien envíe roles inventados o no autorizados (como `"SUPER_ADMIN"` o `"ROOT"`) a través de tu API. Solo entran las opciones predefinidas.
- **Autocompletado en el código**: Al usar Prisma con TypeScript, tu editor te sugiere automáticamente `Role.USER` o `Role.ADMIN`. No tienes que memorizar las palabras exactas ni adivinarlas.
- **Integridad de datos**: Te da la tranquilidad absoluta de saber que el 100% de los registros en tu base de datos tienen roles válidos y estandarizados, facilitando futuras búsquedas o filtros.

## Relación del modelo con las reglas de negocio

| Regla de negocio | Campo o atributo Prisma relacionado |
| :--- | :--- |
| El email no se puede repetir | `email String @unique` |
| Todo usuario tiene un identificador único | `id Int @id @default(autoincrement())` |
| Todo usuario empieza activo | `isActive Boolean @default(true)` |
| El rol por defecto es USER | `role Role @default(USER)` |
| La fecha de creación se asigna automáticamente | `createdAt DateTime @default(now())` |
| La fecha de modificación se actualiza al cambiar el usuario | `updatedAt DateTime @updatedAt` |

## Futuros campos para User
```prisma
lastLoginAt  DateTime @default(now())
avatarUrl    String   @default("url_default")
phone        String?  @unique
bio          String?
```

## Por qué no ejecutamos migraciones hoy

- **Diseño y validación**: Hoy nos enfocamos exclusivamente en pensar, estructurar y validar nuestro modelo de datos en el archivo de Prisma. Es el momento de asegurarnos de que las reglas de negocio (campos únicos, valores por defecto, etc.) están bien definidas.
- **Prevención de errores**: Es fundamental confirmar que el modelo es sólido sobre el papel antes de realizar cambios estructurales en la base de datos.
- **Siguientes pasos**: Mañana, con la seguridad de tener un diseño validado y sin errores, ejecutaremos la migración. Este paso será el encargado de leer nuestro archivo Prisma y traducirlo de forma automática en tablas reales dentro de PostgreSQL.