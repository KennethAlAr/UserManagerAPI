# Día 22 - Primera migración con Prisma

## Qué he hecho

- He revisado que PostgreSQL esté arrancado.
- He comprobado la variable DATABASE_URL.
- He validado el archivo schema.prisma.
- He ejecutado la primera migración con Prisma.
- He creado la carpeta prisma/migrations.
- He revisado el archivo migration.sql.
- He comprobado que existe la tabla User.
- He comprobado que existe la tabla _prisma_migrations.
- He entendido la diferencia entre modelo, migración y tabla.

## Comando principal

```bash
npx prisma migrate dev --name init
```

## Archivos generados

```text
prisma/migrations/
  <timestamp>_init/
    migration.sql
```

## Tablas creadas

```text
User
_prisma_migrations
```

## Campos de la tabla User

```text
id
name
email
passwordHash
role
isActive
createdAt
updatedAt
```

## Explicación personal

La migración convierte el modelo User de schema.prisma en una tabla real dentro de PostgreSQL. A partir de ahora la estructura de la base de datos queda versionada en el repositorio.

## Modelo, migración y tabla

| Concepto | Dónde está | Para qué sirve |
|---|---|---|
| Modelo | prisma/schema.prisma | Define cómo queremos que sea la estructura |
| Migración | prisma/migrations/.../migration.sql | Guarda el cambio generado |
| Tabla | PostgreSQL | Almacena los datos reales |

## Qué hace prisma migrate dev

El comando `prisma migrate dev` lee el archivo schema.prisma, detecta cambios en el modelo, genera una migración SQL, la aplica sobre la base de datos de desarrollo y actualiza el historial de migraciones.

## Esquema del proceso de migración con Prisma

![Esquema del proceso de migración con Prisma](./images/dia-22/Esquema-migracion.png)

## Qué es una migración

Una migración es un archivo de código que registra un cambio específico y versionado en la estructura de la base de datos, actuando como un "historial de versiones" (similar a Git) para nuestras tablas. En lugar de modificar la base de datos manualmente y a ciegas, las migraciones permiten crear, modificar o eliminar tablas y columnas de forma automatizada, ordenada y segura. Esto garantiza que cualquier miembro del equipo de desarrollo, o el propio servidor de producción, pueda replicar exactamente la misma estructura de la base de datos ejecutando un simple comando.

## Análisis del archivo `migration.sql`

### 1. Creación del ENUM `Role`
Define un tipo de dato personalizado llamado `Role` que restringe los valores posibles en la base de datos únicamente a las opciones especificadas:
```sql
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');
```

### 2. Creación de la tabla `User`
Contiene la estructura principal de la entidad de usuarios con sus respectivos tipos de datos y valores por defecto (como el rol inicial o el estado activo):
```sql
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
-- ...
```

### 3. Clave primaria (Primary Key)
Se define al final de la creación de la tabla utilizando la restricción `CONSTRAINT`. Vincula el campo `id` como el identificador único e irrepetible de cada registro, configurado además como `SERIAL` para que sea autoincrementable:

```sql
-- ...
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
```

### 4. Índice único de email (Unique Index)
Crea un índice específico para la columna email. Esto optimiza la velocidad de las búsquedas por este campo y, a nivel de negocio, garantiza que no puedan registrarse dos usuarios con el mismo correo electrónico:

```sql
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
```

## Comparación entre `migrate dev` y `db push`
| Comando | Crea migraciones | Se guarda en el repositorio | Uso principal |
| :--- | :--- | :--- | :--- |
| `npx prisma migrate dev` | **Sí** | **Sí** | Para entornos de **desarrollo**. Crea el historial de cambios y mantiene sincronizado el equipo de programación. |
| `npx prisma db push` | **No** | **No** | Para **prototipado rápido** o pruebas locales. Sincroniza el esquema directamente sin guardar historial. |

## Ciclo de vida de la migración con Prisma

![Ciclo de vida de la migración con Prisma](./images/dia-22/Esquema-migracion_2.png)

## Por qué versionar la base de datos

No basta con crear las tablas manualmente desde herramientas como Adminer porque los cambios quedarían aislados en tu entorno local, impidiendo que la base de datos evolucione al mismo ritmo que el código de la aplicación. Versionar la base de datos mediante migraciones garantiza que cualquier compañero de equipo pueda replicar exactamente la misma estructura en su máquina con un solo comando, asegura que el proyecto pueda reconstruirse desde cero en entornos de prueba o producción de forma automatizada, y mantiene un registro histórico transparente de quién, cuándo y por qué se modificó el esquema de datos.