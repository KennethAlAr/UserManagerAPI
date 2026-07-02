# Día 20 - Instalación y configuración inicial de Prisma

## Qué he hecho

- He instalado Prisma CLI.
- He instalado Prisma Client.
- He ejecutado prisma init.
- He creado la carpeta prisma.
- He revisado el archivo schema.prisma.
- He configurado DATABASE_URL.
- He revisado .env y .env.example.
- He comprobado que .env está en .gitignore.
- He validado el esquema de Prisma.
- He generado Prisma Client.

## Comandos usados

```bash
npm install -D prisma
npm install @prisma/client
npx prisma --version
npx prisma init --datasource-provider postgresql
npx prisma validate
npx prisma generate
```

## Archivos generados o modificados

```text
prisma/schema.prisma
.env
.env.example
.gitignore
package.json
package-lock.json
```

## schema.prisma inicial

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}
```

## DATABASE_URL

```env
DATABASE_URL="postgresql://usermanager:usermanager_password@localhost:5432/usermanager_db"
```

## Explicación personal

Prisma necesita un archivo schema.prisma para saber qué base de datos usamos y qué modelos tendrá el proyecto. Hoy todavía no hemos definido el modelo User, pero hemos dejado Prisma instalado y preparado para hacerlo en el siguiente día.

## Prisma CLI y Prisma Client

La diferencia principal radica en sus funciones dentro del flujo de trabajo: Prisma (haciendo referencia a su CLI o interfaz de comandos) es la herramienta de desarrollo que utilizas en la terminal para gestionar la base de datos, crear el esquema y ejecutar las migraciones; por el contrario, @prisma/client es la librería que se instala en tu proyecto y que utilizas directamente dentro de tu código TypeScript para realizar las consultas, permitiéndote interactuar con los datos de forma segura y tipada. En resumen, mientras que Prisma CLI sirve para construir y preparar la estructura desde fuera, Prisma Client es el motor que usas desde dentro del código para consultar y manipular la base de datos en el día a día.

## Partes de schema.prisma

* **generator client**: Indica a Prisma qué cliente debe generar (normalmente el cliente de JavaScript/TypeScript) para que podamos interactuar con la base de datos desde nuestro código.
* **datasource db**: Bloque de configuración principal donde se define la conexión a la base de datos que va a utilizar el proyecto.
* **provider**: Especifica el motor de base de datos que se va a usar (por ejemplo, `postgresql`, `mysql` o `sqlite`).
* **url**: La dirección de conexión técnica (connection string) necesaria para que Prisma pueda comunicarse con el servidor de la base de datos.
* **env("DATABASE_URL")**: Una función que lee la dirección de conexión de forma segura desde una variable de entorno (generalmente guardada en un archivo `.env`), evitando exponer credenciales en el código fuente.

## Relación de `.env` con Docker Compose

| Parte | Valor en Docker Compose | Valor en DATABASE_URL |
| :--- | :--- | :--- |
| **Usuario** | `POSTGRES_USER` | El primer parámetro tras el protocolo (`postgresql://usermanager:...`) |
| **Contraseña** | `POSTGRES_PASSWORD` | El valor que va tras los dos puntos del usuario (`...:cusermanager_password@...`) |
| **Base de datos** | `POSTGRES_DB` | El nombre que se pone al final de la ruta (`...:5432/usermanager_db`) |
| **Puerto** | `5432:5432` | El número de puerto que va tras el host (`...:5432/...`) |
| **Host** | ejecución local | Se indica como `localhost` o `127.0.0.1` (`...@localhost:5432/...`) |

## Esquema de flujo

![Esquema de flujo](./images/dia-20/Esquema-flujo.png)

El esquema de la imagen "Esquema-flujo.png" muestra el flujo de datos y dependencias en el desarrollo de la aplicación: todo nace en el archivo schema.prisma, donde defines el modelo de datos; a partir de este diseño, se genera automáticamente el Prisma Client, que expone los métodos necesarios para realizar las consultas. Posteriormente, tu API Express utiliza este cliente para interactuar con la base de datos de forma segura, encargándose finalmente de enviar y recibir los datos reales desde el servidor PostgreSQL. En pocas palabras, ilustra cómo el esquema se transforma en código listo para que tu servidor Express se comunique con la base de datos final.

## Preparación para el modelo User

| Campo | Tipo conceptual | Obligatorio | Único | Valor por defecto | Se devuelve al cliente |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | número | sí | sí | automático | sí |
| `name` | texto | sí | no | no | sí |
| `email` | texto | sí | sí | no | sí |
| `passwordHash` | texto | sí | no | no | no |
| `role` | `USER` / `ADMIN` | sí | no | `USER` | sí |
| `isActive` | booleano | sí | no | `true` | sí |
| `createdAt` | fecha | sí | no | automático | sí |
| `updatedAt` | fecha | sí | no | automático | sí |
| `lastLoginAt` | fecha | sí | no | automático | sí |
| `avatarUrl` | texto | sí | no | `url_default` | sí |
| `phone` | texto | no | sí | no | sí |
| `bio` | texto | no | no | no | sí |