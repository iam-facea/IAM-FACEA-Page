# Handoff para una nueva sesión de IA

Este documento transfiere contexto operativo sin transferir autorización. Una sesión nueva debe empezar en `<workspace>/iam-facea-page`, leer el contexto activo, inspeccionar Git sin modificarlo y separar diseño aprobado, hechos históricos y observaciones actuales.

## Estado que debe verificarse

| Tema | Estado que puede usarse al reingresar | Límite de la evidencia |
| --- | --- | --- |
| Git actual | Debe observarse al inicio de cada sesión | Ningún hash, rama o estado de entrega histórico prueba el `HEAD` ni el árbol de trabajo actuales. |
| Baseline e issue #3 | `a13911eaf10b59a0e3587d0f44fa4ee75c870109`, `feat/db-publications-schema` y `8d7c54b` se conservan como antecedentes | Describen un corte pasado del issue #3; no son la rama actual, el trabajo actual ni autorización vigente. |
| Destino eventual | Sin autorización vigente | Cualquier commit, publicación o merge requiere una decisión nueva y evidencia posterior. |
| `main` | Fuera del alcance documental | No modificar ni cambiar la rama por defecto. |
| Configuración local | `supabase init` generó configuración históricamente | `supabase/config.toml` se conserva local y queda excluido de la entrega; no asumirlo en un checkout público. |
| Backend presente en el repositorio | 23 migraciones versionadas y tres Edge Functions para las ocho acciones aprobadas | La reconstrucción local del 2026-12-18 pasó 54/54 pruebas pgTAP y 117/117 pruebas Deno; no prueba por sí sola la migración 23 en Cloud. |
| Cloud observado | En `cpeeairlzggsxbhurdas`, las tres funciones estaban activas; lectura pública y CORS respondieron `200`, y solicitudes editoriales anónimas respondieron `401` antes de mutar estado. Una consulta posterior de sólo lectura confirmó las 23 versiones locales en el historial remoto sin desajustes. | La comparación de historial no inspeccionó de forma independiente la semántica del esquema ni los datos. Por decisión explícita, editor/Auth/RLS sigue pendiente. Ver la [matriz central](../development/mvp-backend-integration-verification.md). |
| Imágenes | Vercel Blob es el proveedor inicial elegido | Por decisión explícita no se hizo una carga real: crearía una fila `content` y un objeto Blob persistentes sin endpoint ni autoridad aprobada de limpieza. La lectura pública de una imagen real permanece sin verificar. No exponer tokens ni claves privilegiadas al cliente. |
| Frontend nuevo | React + Vite está confirmado; todavía no existe una aplicación nueva bajo `apps/` | Las librerías y piezas provisionales deben resolverse con evidencia al crear el frontend. |
| Tracker | GitHub Issues de `iam-facea/IAM-FACEA-Page` es el único tracker | Consultá la [guía del tracker](../agents/issue-tracker.md); cualquier escritura remota requiere autorización explícita. |
| Material local | 75 snapshots, inventario, manifest, cinco copias históricas y `odd/` | Está ignorado y no fue aprobado para publicación ni revisión semántica integral. |

La exclusión de Git evita agregar material no seguido por accidente, pero no audita contenido, no retira archivos ya versionados y no purga historial.

## Orden de lectura completo

Leé estos paths relativos y portables, en este orden:

1. [`AGENTS.md`](../../AGENTS.md)
2. [`README.md`](../../README.md)
3. [`GLOSSARY.md`](../../GLOSSARY.md)
4. [`docs/product/screen-map-iam-facea.md`](../product/screen-map-iam-facea.md)
5. [`docs/development/technology-stack.md`](../development/technology-stack.md)
6. [`docs/product/implementation-roadmap.md`](../product/implementation-roadmap.md)
7. [`docs/architecture/overview.md`](../architecture/overview.md)
8. [`docs/adr/0001-product-monorepo.md`](../adr/0001-product-monorepo.md)
9. [`docs/development/workflow.md`](../development/workflow.md)
10. [`docs/development/local-environment.md`](../development/local-environment.md)
11. [`docs/migration/migration-plan.md`](./migration-plan.md)
12. [`docs/migration/migration-status.md`](./migration-status.md)
13. [`docs/migration/legacy-reference.md`](./legacy-reference.md)
14. [`docs/migration/legacy-backend-contract.md`](./legacy-backend-contract.md)
15. [`docs/migration/mvp-publications-contract-proposal.md`](./mvp-publications-contract-proposal.md)
16. [`docs/migration/handover.md`](./handover.md)
17. [`supabase/README.md`](../../supabase/README.md)

Si está disponible localmente y el alcance corresponde al issue #3, `odd/tasks/db-publications-schema.md` puede aportar evidencia de coordinación, pero no forma parte del checkout público ni sustituye los documentos activos. No cargues por defecto archivos raw, inventarios, manifests, respaldos o instrucciones preservadas.

## Prompt copiable

```text
Estás retomando IAM FACEA desde la raíz portable <workspace>/iam-facea-page.

Primero trabajá únicamente en modo de sólo lectura. Leé, en este orden exacto:
1. AGENTS.md
2. README.md
3. GLOSSARY.md
4. docs/product/screen-map-iam-facea.md
5. docs/development/technology-stack.md
6. docs/product/implementation-roadmap.md
7. docs/architecture/overview.md
8. docs/adr/0001-product-monorepo.md
9. docs/development/workflow.md
10. docs/development/local-environment.md
11. docs/migration/migration-plan.md
12. docs/migration/migration-status.md
13. docs/migration/legacy-reference.md
14. docs/migration/legacy-backend-contract.md
15. docs/migration/mvp-publications-contract-proposal.md
16. docs/migration/handover.md
17. supabase/README.md

Después inspeccioná la rama y el estado de Git sin modificarlos. Consultá remotes sólo si hace falta para responder y esa lectura está autorizada. Separá hechos observados, estados informados por el equipo, diseño aprobado y referencias históricas. `a13911e`, `feat/db-publications-schema`, `8d7c54b` y el estado local que se registró para el issue #3 describen un corte pasado: no afirman cuál es el `HEAD`, la rama ni el trabajo actuales. `main` queda fuera del alcance.

En tu primera respuesta resumí qué está hecho, qué sigue pendiente, cuál es el estado Git observado y cuál es la única pregunta de alcance necesaria antes de escribir.

El contrato de publicaciones MVP aprueba CRUD, dos tablas, ocho rutas bajo tres funciones Edge, Auth para una única identidad editora y Vercel Blob. El repositorio contiene 23 migraciones versionadas y las tres Edge Functions que implementan las ocho acciones aprobadas, además de la base, RLS, grants, seed sintético y borrado lógico. El helper SQL no es un endpoint ni una novena acción. La verificación del 2026-12-18 reconstruyó localmente las 23 migraciones, pasó 54/54 pruebas pgTAP y 117/117 pruebas Deno, y confirmó en Cloud las funciones activas, lectura pública, CORS y rechazos anónimos. Una consulta posterior de sólo lectura confirmó las 23 versiones locales en el historial remoto sin desajustes; no inspeccionó de forma independiente la semántica del esquema ni los datos. Por decisión explícita, el recorrido autenticado de editor/Auth/RLS queda pendiente y no se realizó una carga real de imagen porque dejaría estado persistente sin limpieza autorizada; la lectura pública de una imagen real permanece sin verificar. Consultá `docs/development/mvp-backend-integration-verification.md`.

Para el frontend nuevo, React + Vite es una decisión confirmada. Todavía no existe una aplicación nueva bajo `apps/`; las librerías y demás piezas provisionales se resolverán al crearla con evidencia del runtime real.

supabase/config.toml fue generado localmente en una sesión anterior, permanece ignorado y conservó su contenido durante la implementación DB. No fue endurecido para producción: sus defaults no prueban signup deshabilitado ni preparación de Auth. No lo edites, elimines, publiques ni enlaces como si existiera en el checkout público.

GitHub Issues de `iam-facea/IAM-FACEA-Page` es el único tracker. Consultá `docs/agents/issue-tracker.md` antes de operar sobre tickets y no ejecutes escrituras remotas sin autorización explícita.

No desarrolles, no inicies servicios, no instales, no uses red, no edites, no hagas commit y no publiques por leer este prompt. Las autorizaciones de otra sesión no se heredan automáticamente. Primero verificá el estado local y pedí un alcance nuevo para cualquier continuación. No agregues secretos ni expongas `service_role`, tokens de Blob u otras claves privilegiadas mediante variables o canales del cliente.

Los 75 snapshots, el inventario, el manifest, las cinco copias históricas y odd/ son material local excluido. No los cargues ni ejecutes automáticamente. La evaluación semántica integral del material raw permanece en la Etapa 10.

Los proyectos legacy son externos y de sólo lectura por defecto. Su contrato histórico es evidencia, no diseño nuevo. <workspace>/ui-prototypes es una ubicación hermana propuesta, no creada; los borradores no son especificaciones aprobadas y toda lectura externa requiere permiso explícito.
```

## Política de continuidad

- `main` permanece estable y fuera de esta entrega.
- `feat/db-publications-schema`, `8d7c54b` y el estado registrado del issue #3 son antecedentes; no deduzcas de ellos la rama, el trabajo, los commits ni la entrega actuales.
- No existe permiso vigente de entrega pública: commit, push, PR y merge requieren autorización y evidencia propias.
- La presencia de 23 migraciones y tres Edge Functions en el repositorio no autoriza servicios, proveedores, Cloud ni despliegue. Usá la matriz fechada para distinguir los controles Cloud observados y la correspondencia de historial ya verificada de la semántica del esquema no inspeccionada, editor/Auth/RLS pendiente y lectura pública de imagen real no verificada.
- React + Vite está confirmado para el frontend nuevo, que todavía no existe bajo `apps/`; las librerías provisionales siguen abiertas.
- GitHub Issues de `iam-facea/IAM-FACEA-Page` es el único tracker y sus operaciones remotas conservan sus propias autorizaciones.
- `<workspace>/ui-prototypes` continúa como propuesta externa no creada.

## Qué sigue pendiente

1. Inspeccionar el estado Git y el diff actuales antes de atribuir vigencia a cualquier antecedente, y confirmar que `supabase/config.toml` sigue fuera de cualquier entrega.
2. Decidir por separado commits, cierre de issues y publicación; no adelantar push, PR ni merge.
3. Mantener visible que la correspondencia de las 23 versiones está verificada sólo por historial. Por decisión explícita, dejar para otro alcance el recorrido autenticado de editor/Auth/RLS y no realizar una carga real de imagen sin una vía y autoridad aprobadas de limpieza; no repetir como pendientes los controles públicos, anónimos ni la comparación de migraciones ya observados.
4. Crear el frontend nuevo React + Vite para el MVP inmediato con el refinamiento mínimo necesario. Si persiste una pregunta concreta de alcance después de consultar la documentación, proponer un `grill-with-docs` focalizado bajo una autorización separada; Wayfinder no es un requisito previo.
5. Reservar Wayfinder para un segundo horizonte de decisiones de evolución interdependientes y usar GitHub Issues como tracker.
6. Mantener el archivo raw fuera de publicación hasta una evaluación explícita de la Etapa 10.
7. No tratar fixtures Auth transaccionales como provisión de una identidad real ni exponer secretos o claves privilegiadas al cliente.
