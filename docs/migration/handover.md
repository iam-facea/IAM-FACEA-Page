# Handover de configuración documental

Este documento conserva el handover de una etapa anterior sin convertirlo en autorización de desarrollo. Sus ramas, hashes y pendientes describen cortes históricos. La reentrada vigente comienza con el [handoff para IA](./ai-handoff.md), y las decisiones actuales del frontend están en el [stack tecnológico](../development/technology-stack.md). El [plan canónico](./migration-plan.md) sigue siendo la guía completa.

## Punto de reentrada

| Dato | Estado recuperable |
| --- | --- |
| Raíz de producto | `<workspace>/iam-facea-page` |
| Contenedor padre | `<workspace>`; no está versionado |
| Rama local observada | `feat/db-publications-schema`, con `HEAD` en `8d7c54b` al cierre documental del issue #3 |
| Baseline publicado conocido | `a13911eaf10b59a0e3587d0f44fa4ee75c870109`; no implica `HEAD` actual |
| Cambios posteriores | Implementación DB y documentación locales sin commit; preservar índice, worktree y archivos no seguidos |
| Entrega del issue #3 | Sin push, PR ni merge; no existe permiso vigente de entrega pública ni de cierre del issue |
| `main` y rama por defecto | Fuera del alcance; no deben modificarse |

En ese corte, la autorización cubría únicamente el cierre documental local ejecutado por el padre. No autorizaba commits, publicación, despliegue, cambios en `main` ni continuación funcional. Esa autorización histórica no se hereda.

La raíz para una nueva sesión de IA es `<workspace>/iam-facea-page`, no el contenedor padre ni el workspace legacy. La [guía de entorno local](../development/local-environment.md) describe por separado una ubicación hermana propuesta para borradores HTML.

## Qué ya está preparado

- El baseline documental inicial se publicó como `a13911e`; es una referencia inicial, no una prueba del estado Git actual.
- La rama `feat/db-publications-schema` conservaba el trabajo local del issue #3 sobre `HEAD` `8d7c54b`; ese registro no demuestra la ubicación ni el estado actual de esos archivos.
- La Etapa 3 preservó 75 snapshots (119.057.926 bytes) con hashes verificados. El manifest local tiene SHA256 `1c4de26d6cd386b0c74c5ad47f8389661ffb89bdd6a8d215c25561080f90955c`.
- Los snapshots, el inventario, el manifest y cinco copias históricas están ignorados y permanecen locales; sus wrappers públicos conservan la procedencia.
- La [guía legacy](./legacy-reference.md) fijó los repositorios Front y C# mediante commits; el código no fue copiado al producto.
- Históricamente, Supabase CLI oficial `2.122.0` y Docker habían sido observados y `supabase init` sólo había dejado configuración inicial.
- En el cierre local del issue #3 se observaron servicios activos y una reconstrucción desde cero que aplicó 21 migraciones y un seed de tres publicaciones sintéticas. La suite pasó 5 archivos y 52 pruebas, y el lint local no informó hallazgos. Ese corte no describe por sí solo el árbol actual.
- `supabase/config.toml` permanece ignorado, conservó el hash `5b6b9cd73093e7f66aadfbc7c996b825ffb4ad98` y no fue endurecido para producción.
- El contrato de publicaciones MVP aprueba CRUD, dos tablas, ocho operaciones, tres funciones Edge, Auth para una identidad editora y Vercel Blob. El árbol actual contiene 23 migraciones versionadas y las tres Edge Functions. La [verificación de integración](../development/mvp-backend-integration-verification.md) del 2026-12-18 confirmó la reconstrucción local y controles Cloud acotados; una consulta posterior de sólo lectura confirmó las 23 versiones locales en el historial remoto sin desajustes, sin inspección independiente de la semántica del esquema ni de los datos.
- El plan original y cuatro logs de tareas completadas se conservaron byte a byte. El [wrapper del historial](./work-history/README.md) registra sus hashes sin convertirlos en instrucciones públicas.

Los ejecutables instalados en directorios personales y la configuración de `PATH` pertenecen a cada máquina: no están versionados ni forman parte del repositorio.

## Qué está implementado y qué sigue pendiente

La base local implementa las dos tablas, constraints, índices, grants, RLS por subject exacto, seed sintético, borrado lógico y `read_publications`. Este helper devuelve la proyección pública de seis campos con límite `1–50`, cursor o lookup por id; no es un endpoint ni amplía las ocho operaciones HTTP aprobadas. Las migraciones conservan la configuración editora en `NULL` como default fail-closed y los fixtures Auth de prueba hacen rollback.

El repositorio contiene 23 migraciones versionadas y las tres funciones Edge `publications`, `editor-publications` e `images`. El 2026-12-18 una reconstrucción local limpia aplicó las 23 migraciones y el seed sintético; pgTAP pasó 54/54 y Deno 117/117. En Supabase Cloud se observaron las tres funciones activas, lectura pública y CORS con `200`, y rechazo `401` para solicitudes editoriales anónimas antes de mutar estado.

Siguen pendientes o requieren evidencia vigente:

- por decisión explícita de la persona usuaria, obtener en otro alcance una sesión editora segura para verificar Auth, autorización y RLS; los rechazos anónimos `401` ya permanecen verificados;
- mantener sin verificar la lectura pública de una imagen real en este entorno: la persona usuaria decidió no realizar una carga que dejaría una fila `content` y un objeto Blob persistentes sin endpoint ni autoridad aprobada de limpieza;
- crear el frontend nuevo React + Vite: `apps/web` todavía no existe;
- definir y ejecutar los controles reales de ese frontend cuando se cree.

No copies la arquitectura C#, sus contratos o su esquema: permanecen como evidencia histórica.

## Política de ramas registrada en ese corte

`main` quedaba estable y fuera de aquel cierre. `feat/db-publications-schema` era la rama local registrada para el issue #3, sin autorización vigente para commit, push, PR o merge. `develop` figuraba como integración prevista. Este antecedente no prueba la rama ni el worktree actuales: verificá Git al reingresar y no afirmes una entrega sin evidencia.

## Cambio de planificación aceptado

La Etapa 6 separó **6.1, elegir el camino**, de **6.2, ejecutar un puente de aprendizaje sólo si fue elegido**. El puente nunca fue un prerrequisito. Después se confirmó React + Vite para el frontend nuevo; la secuencia vigente está en la [hoja de ruta de implementación](../product/implementation-roadmap.md).

El frontend definitivo se construirá desde cero. Esto no impide incorporar deliberadamente assets, contenido o referencias revisadas, pero sí evita heredar automáticamente la aplicación legacy o un puente temporal. `apps/web` todavía no existe y ningún reporte histórico autoriza crearlo o desplegarlo.

## Cómo continuar con seguridad

1. Abrí la nueva sesión en `<workspace>/iam-facea-page`.
2. Usá el [prompt y orden de lectura del handoff](./ai-handoff.md).
3. Inspeccioná Git en modo de sólo lectura y distinguí observaciones actuales de referencias históricas.
4. En la primera respuesta, resumí lo hecho, lo pendiente y el estado Git; después pedí el próximo alcance antes de escribir.
5. Si el cierre local del issue #3 ya fue revisado, pedí un alcance nuevo antes de commit, publicación o trabajo en las capacidades pendientes.

## Límite de la compuerta registrada

Aquel cierre alineó el subconjunto documental activo con la base local verificada sin autorizar su publicación. Las exclusiones reducen el riesgo de publicar material local, pero un `.gitignore` sólo afecta archivos no seguidos: no audita seguridad, no elimina contenido ya versionado y no purga historial.

No se realizó la revisión semántica o funcional de los 75 snapshots, PDFs, diagramas, contratos, prompts ni materiales legacy. Tampoco se aprobó su publicación. Evaluar si cada elemento se conserva como evidencia, se adapta o no se usa, y crear o actualizar documentación activa según requisitos validados, sigue siendo trabajo de la Etapa 10.

El [estado de migración](./migration-status.md), el [contrato aprobado de publicaciones MVP](./mvp-publications-contract-proposal.md), la [guía de referencias legacy](./legacy-reference.md), el [entorno local](../development/local-environment.md) y la [guía de Supabase](../../supabase/README.md) completan el contexto público. Los archivos locales ignorados son opcionales para tareas expresamente autorizadas y nunca deben cargarse o ejecutarse automáticamente.

## Aprendizajes clave

1. El cierre local del issue #3 verificó históricamente 21 migraciones y 52 pruebas; el árbol actual versiona 23 migraciones.
2. El helper SQL público no implementa un endpoint ni agrega una novena operación.
3. La verificación del 2026-12-18 confirmó 54/54 pruebas pgTAP, 117/117 pruebas Deno y controles Cloud públicos/anónimos. Una consulta posterior confirmó las 23 versiones locales en el historial remoto sin desajustes; esa comparación no inspeccionó la semántica del esquema ni los datos. El recorrido autenticado de editor/Auth/RLS queda pendiente por decisión explícita.
4. La persona usuaria decidió no realizar una carga real de imagen porque dejaría una fila `content` y un objeto Blob persistentes sin endpoint de borrado ni autoridad aprobada de limpieza. La lectura pública de una imagen real permanece sin verificar; es un resultado acotado, no una solicitud de rediseño.
5. Las ramas, hashes y permisos del issue #3 son antecedentes: el estado Git y cualquier autorización deben observarse de nuevo.
