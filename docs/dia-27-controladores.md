# Día 27 - Controladores

## Qué he hecho

- He creado la carpeta src/controllers.
- He creado health.controller.ts.
- He movido la lógica de GET /api/health a getHealth.
- He creado user.controller.ts.
- He movido la lógica de usuarios a funciones controladoras.
- He simplificado health.routes.ts.
- He simplificado debug-prisma.routes.ts.
- He comprobado que las rutas siguen funcionando.
- He comprobado que los datos siguen llegando a PostgreSQL mediante Prisma.

## Archivos creados

```text
src/controllers/health.controller.ts
src/controllers/user.controller.ts
```

## Estructura actual

```text
src/
  prisma.ts
  server.ts
  routes/
    health.routes.ts
    debug-prisma.routes.ts
  controllers/
    health.controller.ts
    user.controller.ts
```

## Controladores creados

| Controlador | Función |
| --- | --- |
| `getHealth` | Devuelve el estado de la API |
| `getUsers` | Lista usuarios |
| `getActiveUsers` | Lista usuarios activos |
| `getUserById` | Busca un usuario por ID |
| `createDebugUser` | Crea un usuario temporal con Prisma |

## Antes y después

Antes:

```ts
debugPrismaRouter.get("/users", async (req, res, next) => {
  // lógica completa aquí
});
```

Después:

```ts
debugPrismaRouter.get("/users", getUsers);
```

## Explicación personal

Los controladores permiten separar la definición de rutas de la lógica que responde a cada petición. Esto hace que los archivos de rutas sean más fáciles de leer y prepara el proyecto para añadir servicios y repositorios.

## Esquema de los `controllers`

![Esquema de los controllers](./images/dia-27/Esquema-controllers.png)

En este día el controlador todavía usa Prisma directamente. En los próximos días se añadirá una capa de servicio y una capa de repositorio para separar mejor las responsabilidades.

## Tabla de responsabilidades

| Archivo | Responsabilidad |
| :--- | :--- |
| `server.ts` | Configura Express y monta routers |
| `health.routes.ts` | Define rutas de health |
| `health.controller.ts` | Responde al health check |
| `debug-prisma.routes.ts` | Define rutas temporales de usuario |
| `user.controller.ts` | Gestiona las peticiones de usuario |

## Qué es un controlador

Un controlador actúa como el intermediario principal en una aplicación. Su función es recibir la petición HTTP enviada por el cliente, ejecutar la lógica de negocio necesaria (o delegar esa tarea a otros servicios) y, finalmente, devolver una respuesta adecuada al usuario, como datos en formato JSON o un código de estado que indique el resultado de la operación.

## Lógica trasladable a un servicio en user.controller.ts

Actualmente, el controlador asume demasiadas responsabilidades que no le corresponden. Para seguir el patrón de diseño **Service Layer**, podemos extraer la siguiente lógica:

### 1. Validación de datos y normalización
En la función `createDebugUser`, el controlador se encarga de verificar la existencia de campos y de limpiar/normalizar las entradas (`trim`, `toLowerCase`). Esto debería realizarse en un servicio o mediante validadores dedicados:
* **Validación de campos obligatorios:** Comprobar si `name`, `email` y `password` existen.
* **Normalización:** Limpiar espacios en blanco y convertir el email a minúsculas.
* **Reglas de negocio:** Validar la longitud mínima del password o el formato del email.

### 2. Lógica de negocio específica
En `getUsersByRole`, el controlador realiza una validación manual del rol:
* **Filtrado y validación de roles:** La lógica que comprueba si un rol es válido (`'USER'` o `'ADMIN'`) y lo normaliza es una regla de negocio que debe residir fuera del controlador.

### 3. Operaciones de persistencia y manejo de errores de BD
Aunque Prisma está en el controlador, la construcción de consultas complejas y el manejo de errores específicos de la base de datos (como el código `P2002` para emails duplicados) pueden encapsularse:
* **Abstracción de consultas:** El servicio debería exponer funciones como `userService.createUser(...)` o `userService.findByRole(...)`.
* **Gestión de errores de negocio:** El servicio puede capturar errores de Prisma y relanzarlos como errores de dominio más claros (por ejemplo, `UserAlreadyExistsError`), evitando que el controlador conozca los detalles técnicos de la base de datos.

### 4. Transformación de datos
* **Hashing de contraseñas:** La lógica para decidir cómo crear el `passwordHash` (actualmente simulada con `hash_temporal_`) debe estar en una capa de servicio o un módulo de seguridad, nunca directamente en el controlador.

## Comparación `routes` y `controllers`

| Capa | Qué sabe | Qué no debería saber |
| :--- | :--- | :--- |
| **Route** | URL y método HTTP | Lógica interna compleja |
| **Controller** | `req`, `res`, `status`, `json` | Detalles profundos de negocio |
| **Service (futuro)** | Reglas de negocio | Detalles de Express |
| **Repository (futuro)** | Acceso a datos | Reglas HTTP |