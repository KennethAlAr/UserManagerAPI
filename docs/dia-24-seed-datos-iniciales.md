# Día 24 - Seed de datos iniciales

## Qué he hecho

- He creado el archivo prisma/seed.ts.
- He usado Prisma Client dentro del seed.
- He creado un usuario ADMIN inicial.
- He creado un usuario USER activo.
- He creado un usuario USER inactivo.
- He usado upsert para evitar duplicados.
- He configurado el comando de seed.
- He ejecutado prisma db seed.
- He comprobado los datos con Prisma Studio.
- He ejecutado el seed más de una vez para comprobar que no duplica usuarios.

## Comando principal

```bash
npx prisma db seed
```

O mediante script:

```bash
npm run prisma:seed
```

## Usuarios creados

| Nombre | Email | Role | Activo |
|---|---|---|---|
| Admin Principal | admin@email.com | ADMIN | sí |
| Usuario Demo | user@email.com | USER | sí |
| Usuario Inactivo | inactive@email.com | USER | no |

## Archivo creado

```text
prisma/seed.ts
```

## Explicación de upsert

`upsert` permite crear un registro si no existe o actualizarlo si ya existe.

En este seed se usa para que los usuarios iniciales no se dupliquen aunque ejecutemos el comando varias veces.

## Nota sobre passwordHash

De momento se usan valores temporales como:

```text
hash_temporal_admin123
```

Más adelante, en la fase de seguridad, estos valores se sustituirán por hashes reales generados con bcrypt.

## Datos manuales frente a seed

| Forma de crear datos | Ventaja | Problema |
| :--- | :--- | :--- |
| Prisma Studio | Rápido para pruebas puntuales | No queda documentado en el código |
| Adminer | Permite trabajar directamente con la base de datos | Puede ser fácil cometer errores |
| Seed | Repetible y versionado | Requiere escribir un script |

El seed es la opción más adecuada para datos iniciales del proyecto.

## Seed.ts

![Esquema seed.ts](./images/dia-24/Esquema-seed.png)

El archivo seed.ts usa Prisma Client para insertar usuarios iniciales en PostgreSQL. Después podemos comprobarlos con Prisma Studio.

## Qué es un seed

Un seed es un script diseñado para automatizar la inserción de datos iniciales en una base de datos. Su función principal es poblar el entorno con registros básicos, como usuarios administradores, configuraciones predeterminadas o datos de prueba, permitiendo que el proyecto sea funcional y testeable inmediatamente después de desplegarse o configurarse por primera vez, sin necesidad de introducirlos manualmente.

## Por qué usamos upsert

Utilizamos `upsert` porque es una operación "idempotente", es decir, garantiza que el resultado sea siempre el mismo sin importar cuántas veces se ejecute el script. Si utilizáramos simplemente `create`, al ejecutar el seed por segunda vez, el programa intentaría insertar registros que ya existen, lo que provocaría un error de violación de clave única (`Unique Constraint Violation`) y detendría el proceso. En cambio, `upsert` verifica si el registro ya existe: si está, lo actualiza (o no hace nada), y si no, lo crea, permitiéndonos ejecutar el seed tantas veces como necesitemos sin riesgos ni fallos.

## Comparación entre migración y seed

| Concepto | ¿Cambia estructura? | ¿Inserta datos? | ¿Se guarda en el repositorio? |
| :--- | :---: | :---: | :---: |
| **Migración** | Sí | No | Sí |
| **Seed** | No | Sí | Sí |

## Preparación de datos para futuras pruebas

| Caso futuro | Usuario que servirá para probarlo |
| :--- | :---: |
| Login como ADMIN | Admin |
| Login como USER | User |
| Usuario inactivo no puede entrar | Inactivo |
| ADMIN lista usuarios | Admin |
| USER no puede listar usuarios | User |