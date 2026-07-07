# Día 23 - Prisma Studio

## Qué he hecho

- He arrancado PostgreSQL con Docker Compose.
- He comprobado que existe la migración inicial.
- He ejecutado Prisma Studio.
- He abierto la tabla User.
- He revisado las columnas del modelo.
- He comprobado visualmente los campos id, name, email, passwordHash, role, isActive, createdAt y updatedAt.
- He creado un usuario temporal.
- He comprobado valores automáticos.
- He probado la restricción de email único.
- He probado el enum Role.
- He modificado isActive.
- He eliminado el usuario temporal.

## Comando usado

```bash
npx prisma studio
```

O mediante script:

```bash
npm run prisma:studio
```

## URL habitual

```text
http://localhost:5555
```

## Tabla revisada

```text
User
```

## Campos observados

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

## Diferencia entre migración y seed

| Concepto | Qué hace |
|---|---|
| Migración | Crea o modifica la estructura de la base de datos |
| Seed | Inserta datos iniciales |

## Explicación personal

Prisma Studio es una herramienta visual que permite ver y editar los datos de la base de datos. Me ayuda a comprobar que la migración ha creado correctamente la tabla User y que las restricciones del modelo funcionan.

## Prisma Studio frente a Adminer

| Herramienta | Para qué sirve |
|---|---|
| Adminer | Gestionar la base de datos de forma general |
| Prisma Studio | Ver y editar datos desde el modelo Prisma |

Adminer muestra la base de datos desde un punto de vista más general. Prisma Studio está más integrado con el proyecto Prisma.

## Esquema de flujo de trabajo de Prisma Studio
![Equema de flujo de trabajo de Prisma Strudio](./images/dia-23/Esquema-flujo-trabajo-prisma-studio.png)

Prisma Studio se conecta a la base de datos usando la configuración de Prisma y permite visualizar los modelos como tablas editables.

## Para qué sirve Prisma Studio

Prisma Studio es una interfaz gráfica de usuario en el navegador que funciona como un panel de control visual para nuestra base de datos durante la etapa de desarrollo. Su principal utilidad es permitirnos ver, filtrar y editar registros de forma rápida y visual sin necesidad de escribir consultas SQL complejas o abrir clientes externos. Resulta una herramienta indispensable para comprobar al instante que las migraciones se han aplicado correctamente, validar en tiempo real si las operaciones de nuestra API (como crear o actualizar un usuario) se han guardado con éxito, rellenar datos temporales de prueba y detectar rápidamente errores de persistencia analizando directamente el estado real de los datos.

## Comparativa de herramientas de prueba y visualización

| Herramienta | Qué prueba |
| :--- | :--- |
| **Thunder / Postman** | Los endpoints HTTP de nuestra API Express, simulando peticiones de un cliente antes de tener el frontend. |
| **Prisma Studio** | Los datos internos desde el punto de vista del modelo de Prisma, permitiendo ver si las operaciones del backend persisten correctamente. |
| **Adminer** | El estado general y directo de la base de datos PostgreSQL en Docker de forma independiente a Prisma. |
| **Frontend entregado** | La integración completa del sistema, probando la API desde la perspectiva y acciones de un usuario real. |

## Comprobación visual de restricciones con Prisma Studio

Al interactuar directamente con los datos desde la interfaz gráfica de Prisma Studio, se ha puesto a prueba el comportamiento del sistema al intentar introducir valores que violan las restricciones definidas en nuestro esquema. Tras realizar las pruebas, se ha observado lo siguiente:

* **Email único**: Al intentar duplicar un correo electrónico ya existente en otra fila, la interfaz detecta el conflicto con el índice único de PostgreSQL.
* **Role limitado a USER o ADMIN**: Al hacer clic sobre el campo `role`, Prisma Studio ni siquiera permite escribir texto libre; despliega un menú interactivo con las dos únicas opciones válidas del `ENUM` (`USER` y `ADMIN`), bloqueando cualquier otro valor.
* **isActive booleano**: Este campo se muestra como un interruptor o casilla de verificación (true/false), lo que impide físicamente introducir texto o números inválidos.

**Resultado observado**: Si se intenta forzar la inserción de un dato que no cuadra con las reglas del esquema y se pulsa el botón de guardar, Prisma Studio bloquea la operación y muestra un **mensaje de error abajo a la izquierda** detallando qué restricción se está incumpliendo. Esto demuestra que la base de datos está protegida contra datos corruptos o inválidos tanto a nivel de tipo como de negocio.

## Consideraciones sobre la gestión de datos manuales en desarrollo

No conviene dejar registros creados manualmente en las tablas porque próximamente se implementará un script de *seed* encargado de automatizar la carga de usuarios iniciales y entornos de prueba estándar. Para que este script se ejecute de manera predecible y controlada, es fundamental partir de una base de datos limpia o libre de registros residuales innecesarios, evitando así posibles conflictos de duplicidad con los índices únicos (como el correo electrónico) o alteraciones en los identificadores autoincrementables del sistema.

## Preparación para el seed

Para garantizar un entorno de desarrollo consistente, predecible y fiel a las pruebas iniciales del proyecto, se ha optado por reutilizar la estructura de datos predefinida en nuestro archivo TypeScript. Esta selección cubre con creces la propuesta mínima necesaria, ofreciendo un abanico completo de perfiles (administradores y usuarios estándar) en diferentes estados de actividad para testear la lógica de negocio de la API.

A continuación se detalla el conjunto de datos exacto que conformará el estado inicial de nuestra base de datos PostgreSQL:

* **Ana García** (Usuario Demo)
  * ana@email.com
  * USER
  * activo

* **Carlos Pérez** (Admin Principal)
  * carlos@email.com
  * ADMIN
  * activo

* **Laura Martínez** (Usuario Inactivo)
  * laura@email.com
  * USER
  * inactivo

* **Kenneth Alonso** (Admin Principal)
  * kenneth@email.com
  * ADMIN
  * activo

* **Sara Gómez** (Usuario Inactivo)
  * sara@email.com
  * USER
  * inactivo