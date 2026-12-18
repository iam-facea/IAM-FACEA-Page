# Verificación de integración del backend MVP

**Fecha de verificación:** 2026-12-18

**Issue:** GitHub #41

**Entorno de integración seleccionado:** proyecto Supabase Cloud `cpeeairlzggsxbhurdas`

Este documento centraliza la evidencia vigente de integración del backend de publicaciones MVP. Registra únicamente resultados observados y límites pendientes; no incluye claves, identificadores de usuarios, tokens, cookies, datos de publicaciones ni URLs de imágenes.

## Criterio de evidencia

- **Observado el 2026-12-18:** resultado obtenido durante la verificación local o Cloud de este trabajo.
- **Reporte previo:** antecedente documental o informado por el equipo que no sustituye una comprobación actual.
- **Pendiente o no ejecutado por decisión:** control que la persona usuaria decidió dejar para una verificación posterior o no realizar dentro de este alcance.

Los reportes previos sobre despliegue, Auth o almacenamiento se mantienen separados de la evidencia fechada. La presencia de código o migraciones en el repositorio tampoco demuestra por sí sola su aplicación en Cloud.

## Matriz central de verificación

| Área | Comprobación | Evidencia observada el 2026-12-18 | Estado y límite |
| --- | --- | --- | --- |
| Repositorio | Cadena de migraciones | Existen 23 migraciones SQL ordenadas. La última es `20261030014000_grant_service_role_content_and_publication.sql`. | **Verificado localmente.** Describe el árbol actual, no la base remota. |
| Runtime local inicial | Estado restaurado por `supabase start` | El arranque restauró un backup local obsoleto con 22 migraciones. La primera ejecución de pgTAP tuvo 2 fallas y `supabase migration list --local` mostró `20261030014000` sin aplicar. | **Diagnóstico confirmado.** Las fallas correspondían al estado local restaurado, no a una cadena limpia de 23 migraciones. |
| Reconstrucción local | Reset autorizado | Después de un `supabase db reset` explícitamente autorizado, se aplicaron las 23 migraciones y el seed sintético. | **Verificado.** El reset fue destructivo sólo para la base local. |
| Base local | Suite pgTAP | `supabase test db` pasó 54 de 54 pruebas en 6 archivos. | **Verificado.** |
| Edge Functions locales | Suite Deno en contenedor | La suite pasó 117 de 117 pruebas. | **Verificado.** |
| Funciones Cloud | Estado y versión | `publications` figura ACTIVE v3; `images`, ACTIVE v4; `editor-publications`, ACTIVE v4. Las tres informan `verify_jwt=false`. | **Verificado en el proyecto seleccionado.** La autorización editorial sigue dependiendo de la validación de sesión y del subject exacto dentro de las funciones y de RLS. |
| Lectura pública Cloud | GET de publicaciones | Respondió `200` y respetó la forma pública aprobada. | **Verificado sin registrar datos de publicaciones.** |
| CORS Cloud | Preflight `OPTIONS` | Respondió `200`, con origen permitido `*`, headers `authorization, x-client-info, apikey, content-type` y métodos `GET, POST, PUT, DELETE, OPTIONS`. | **Verificado.** CORS no sustituye autenticación ni autorización. |
| Rechazo editorial anónimo | GET editorial sin sesión | Respondió `401` antes de cualquier mutación. | **Verificado.** |
| Rechazo de carga anónima | POST de imagen sin sesión | Respondió `401` antes de cualquier mutación. | **Verificado.** No se envió un archivo real. |
| Correspondencia de migraciones Cloud | `supabase migration list --linked` | Una ejecución posterior de sólo lectura finalizó correctamente y confirmó que las 23 versiones de migración locales existen en el historial remoto, sin versiones exclusivas de un lado ni desajustes. | **Verificado por comparación de historial.** Este resultado no inspecciona de forma independiente la semántica del esquema ni los datos remotos. |
| Editor autenticado y RLS | Lecturas y mutaciones con sesión editora segura | La persona usuaria decidió dejar esta verificación pendiente. Los límites anónimos ya observados permanecen verificados: las solicitudes editoriales y de carga sin sesión respondieron `401` antes de mutar estado. | **Pendiente por decisión explícita.** No se verificaron lectura editorial, mutaciones autorizadas ni rechazo por RLS a identidades autenticadas no autorizadas. |
| Imagen real | Carga y lectura pública del objeto | La persona usuaria decidió no realizar una carga Cloud real porque una carga exitosa crearía una fila persistente en `content` y un objeto persistente en Blob. | **Resultado acotado completado.** El MVP aprobado no expone endpoint de borrado ni existe autoridad aprobada para limpiar huérfanos; la capacidad de lectura pública de una imagen real permanece sin verificar en el entorno seleccionado. |

## Interpretación

La integración local queda verificada sobre una reconstrucción limpia de las 23 migraciones: pgTAP pasó 54/54 y Deno pasó 117/117. En Cloud quedaron verificadas la disponibilidad y versión informada de las tres funciones, la lectura pública, CORS y el rechazo temprano de solicitudes editoriales anónimas.

La comparación posterior del historial de migraciones confirmó que las 23 versiones locales están registradas remotamente sin desajustes. Esta evidencia se limita al historial que informa la CLI: no demuestra por sí sola que la semántica efectiva del esquema o los datos remotos hayan sido inspeccionados de forma independiente.

Por decisión explícita de la persona usuaria, la verificación autenticada de editor, Auth y RLS queda pendiente. También se decidió no realizar una carga real de imagen porque dejaría una fila `content` y un objeto Blob persistentes sin endpoint de borrado ni autoridad aprobada para retirarlos. Por ese motivo, la lectura pública de una imagen real permanece sin verificar en el entorno seleccionado; este límite conserva el contrato MVP vigente y no solicita rediseñar el backend.

## Documentos relacionados

- [Operaciones locales de Supabase](../../supabase/README.md)
- [Guía de despliegue a Supabase Cloud](./supabase-cloud-deployment.md)
- [Contrato aprobado de publicaciones MVP](../migration/mvp-publications-contract-proposal.md)
- [Estado de la migración](../migration/migration-status.md)
