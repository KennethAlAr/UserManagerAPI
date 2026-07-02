# Día 19 - ORM o acceso a datos

## Qué he hecho

- He entendido qué significa acceso a datos.
- He comparado SQL directo, Prisma, TypeORM y Sequelize.
- He aprendido qué es un ORM.
- He analizado ventajas e inconvenientes de cada opción.
- He relacionado el acceso a datos con el modelo User.
- He decidido usar Prisma como ORM principal del proyecto.

## Qué es el acceso a datos

El acceso a datos es la parte del backend encargada de leer y escribir información en la base de datos.

En este proyecto, la API necesitará acceder a PostgreSQL para crear, consultar, modificar y desactivar usuarios.

El flujo será:

Cliente HTTP → API Express → Capa de acceso a datos → PostgreSQL

## Comparación de opciones

| Opción | Cómo se trabaja | Ventaja principal | Inconveniente principal |
| :--- | :--- | :--- | :--- |
| SQL directo | Escribiendo consultas SQL | Muy transparente | Más código manual |
| Prisma | Modelos en schema.prisma y cliente tipado | Muy claro con TypeScript | Hay que aprender su ecosistema |
| TypeORM | Clases, entidades y decoradores | Orientado a objetos | Más configuración inicial |
| Sequelize | Modelos ORM clásicos | Muy conocido en Node.js | Menos natural con TypeScript moderno |

## SQL directo frente a Prisma

Ejemplo conceptual con SQL directo:

```ts
const result = await pool.query(
  "SELECT * FROM users WHERE id = $1",
  [id]
);
```

Ejemplo conceptual con Prisma:

```ts
const user = await prisma.user.findUnique({
  where: { id }
});
```

Ambos enfoques buscan un usuario por id, pero Prisma lo expresa desde el modelo User.

## Decisión técnica

Para este reto usaremos Prisma.

Motivos:

- Encaja muy bien con TypeScript.
- Permite definir modelos de forma clara.
- Genera un cliente tipado.
- Incluye migraciones.
- Incluye Prisma Studio.
- Reduce SQL repetitivo.
- Se integra bien con una arquitectura por capas.

SQL directo sigue siendo importante para entender qué ocurre por debajo, pero no será el camino principal del proyecto.

## Prisma dentro de la arquitectura

Más adelante, Prisma se usará desde la capa de repositorio.

Flujo previsto:

Route → Controller → Service → Repository → Prisma → PostgreSQL

Responsabilidades:

- Route: define la ruta.
- Controller: gestiona req y res.
- Service: aplica reglas de negocio.
- Repository: accede a los datos.
- Prisma: comunica con PostgreSQL.

## Relación con el modelo User

En el día 18 diseñamos el modelo persistente User.

Campos principales:

- id
- name
- email
- passwordHash
- role
- isActive
- createdAt
- updatedAt

En los próximos días este diseño se convertirá en un modelo Prisma dentro del archivo schema.prisma.

## Relación User - Schema

![Relación User - Schema](./images/dia-19/Arquitectura-user-schema.png)

Este diagrama muestra cómo el diseño conceptual del usuario terminará convirtiéndose en una tabla real en PostgreSQL, accesible desde la API mediante Prisma Client.

## Qué es un ORM

Un ORM (Object-Relational Mapping) es una herramienta que te permite trabajar con la base de datos usando directamente los modelos y métodos de tu lenguaje de programación. Su gran ventaja es que actúa como un puente que traduce tus objetos de código en tablas de la base de datos, reduciendo drásticamente la necesidad de escribir SQL repetitivo. De este modo, en lugar de redactar largas consultas manuales para cada operación, puedes crear, buscar o actualizar registros usando las funciones nativas de tu propio código, lo que hace que el desarrollo sea mucho más rápido, limpio y menos propenso a errores.

## ¿Por qué elegimos Prisma?

Prisma es una excelente elección para este reto principalmente por tres motivos. En primer lugar, ofrece una integración nativa y excelente con TypeScript, proporcionando un tipado automático que detecta errores en el código antes de que lleguen a la base de datos. En segundo lugar, su sistema de archivos permite definir los modelos de datos de forma clara, estructurada y fácil de leer, lo que agiliza el diseño del proyecto. Por último, automatiza la gestión de migraciones e incluye Prisma Studio, una interfaz visual intuitiva que facilita enormemente la consulta y manipulación de los datos en tiempo real sin necesidad de escribir SQL manual.

## SQL direct VS Prisma

| Aspecto | SQL directo | Prisma |
| :--- | :--- | :--- |
| **Cómo se escriben consultas** | Mediante cadenas de texto con sintaxis SQL nativa (`SELECT * FROM...`). | Usando métodos y funciones del lenguaje de programación (`prisma.user.findMany()`). |
| **Relación con TypeScript** | No tiene tipado nativo; requiere mapeo manual o librerías extra para evitar errores de tipo. | Integración excelente y nativa; genera tipos automáticos basados en tu esquema de base de datos. |
| **Facilidad inicial** | Curva más compleja si no se domina SQL; requiere gestionar conexiones y formatear datos a mano. | Muy alta; la sintaxis es intuitiva y el autocompletado del IDE ayuda desde el primer momento. |
| **Control sobre SQL** | Total y absoluto; tú decides exactamente qué consultas se ejecutan y cómo se optimizan. | Abstraído; Prisma genera el SQL por ti, aunque permite ejecutar SQL nativo si es estrictamente necesario. |
| **Cantidad de código manual** | Elevada; hay que escribir mucho código repetitivo (*boilerplate*) para abrir conexiones y mapear resultados. | Mínima; reduce drásticamente el código manual al automatizar las operaciones CRUD básicas. |
| **Migraciones** | Manuales; dependes de scripts `.sql` externos o herramientas de terceros para gestionar los cambios de esquema. | Automatizadas; genera y aplica las migraciones de forma controlada a partir del archivo de modelado (`schema.prisma`). |
| **Herramienta visual** | Depende de software externo instalado en el sistema (como DBeaver, pgAdmin, etc.). | Incluida de forma nativa mediante **Prisma Studio**, una interfaz web para gestionar los datos en tiempo real. |

## Prisma Studio

Prisma Studio será una herramienta clave durante el reto porque nos permitirá gestionar la base de datos de forma visual e intuitiva sin necesidad de escribir código SQL. En primer lugar, nos facilitará ver y consultar los datos en tiempo real, lo que servirá para comprobar los usuarios iniciales cargados en el sistema y verificar que la base de datos se ha poblado correctamente. Además, nos permitirá realizar operaciones rápidas como crear, editar o eliminar registros directamente desde su interfaz gráfica, lo cual es ideal para hacer pruebas de flujo. Por último, será fundamental para comprobar si las migraciones han funcionado correctamente, confirmando visualmente que los cambios en la estructura y los nuevos modelos se han aplicado bien en la base de datos.

## Prisma y arquitectura por capas

| Capa | Responsabilidad | ¿Usa Prisma directamente? |
| :--- | :--- | :--- |
| **Route** | Define rutas | no |
| **Controller** | Maneja petición y respuesta | no |
| **Service** | Aplica reglas de negocio | no |
| **Repository** | Accede a datos | sí |
| **Prisma** | Comunica con PostgreSQL | sí |