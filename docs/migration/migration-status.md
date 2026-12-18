# Estado de la migración documental

El [plan canónico activo](./migration-plan.md) vive en este repositorio. El traspaso documental no completa el plan de producto: las Etapas 3 y 4 conservan evidencia local y el repositorio contiene 23 migraciones versionadas y tres Edge Functions para la Etapa 5. La [verificación de integración del backend MVP](../development/mvp-backend-integration-verification.md), fechada el 2026-12-18, registra evidencia local completa y controles Cloud acotados. Una consulta posterior de sólo lectura confirmó las 23 versiones locales en el historial remoto sin desajustes, sin inspeccionar de forma independiente la semántica del esquema ni los datos. La sesión editora/Auth/RLS queda pendiente por decisión explícita y no se realizó una carga real de imagen por el estado persistente sin limpieza autorizada que generaría.

**Corte histórico del issue #3:** `a13911e`, `feat/db-publications-schema` y `8d7c54b` describen una reentrada anterior. No prueban el `HEAD`, la rama, el worktree ni la entrega actuales. El estado vigente debe observarse al comenzar mediante el [handoff para IA](./ai-handoff.md).

## Estado por etapa

| Etapa | Estado | Alcance |
| --- | --- | --- |
| 1 — Preservación | Parcial | Existe respaldo, pero no demuestra revisión completa de secretos, privacidad, licencias ni backup de PostgreSQL. |
| 2 — Monorepo mínimo | Publicada | El commit inicial `a13911e` fue publicado. Protección de ramas, CI, aplicaciones y automatizaciones no están configuradas. |
| 3 — Archivo y clasificación | Integridad local verificada | 75/75 hashes y tamaños coinciden. Las fuentes raw permanecen locales e ignoradas; la revisión semántica, funcional, de privacidad y licencias sigue pendiente. |
| 4 — Referencias legacy | Documentada y verificada localmente | La [guía activa](./legacy-reference.md) fija URL, commit, navegación y límites para Front y C#. No se clonó, ejecutó, modificó ni copió código legacy. |
| 5 — Publicaciones MVP | Código local verificado; controles Cloud acotados verificados | Git versiona 23 migraciones, dos tablas, RLS, borrado lógico y 3 Edge Functions. El 2026-12-18 pgTAP pasó 54/54 en 6 archivos y Deno 117/117. En Cloud se verificaron funciones activas, lectura pública, CORS y rechazos anónimos `401`; una consulta posterior confirmó las 23 versiones locales en el historial remoto sin desajustes. Esa comparación no inspeccionó la semántica del esquema ni los datos. Editor/Auth/RLS queda pendiente por decisión explícita y la lectura pública de una imagen real sigue sin verificar porque no se autorizó crear el huérfano persistente necesario para probarla. |
| 6 — Recorrido al frontend | Reemplazado por la hoja de ruta vigente | La [hoja de ruta](../product/implementation-roadmap.md) ordena el MVP inmediato; cualquier puente legacy requiere alcance explícito. |
| 7 — Frontend nuevo | Stack decidido; implementación pendiente | React + Vite está confirmado en el [stack tecnológico](../development/technology-stack.md), pero `apps/web` no existe. |
| 8 — Despliegues | Pendiente para el frontend nuevo | No hay CI ni despliegue del nuevo frontend. La verificación fechada aporta evidencia parcial del backend Supabase Cloud seleccionado; los despliegues legacy, Render y cualquier frontend externo siguen siendo estados informados por el equipo, no evidencia operativa vigente. |
| 9 — Cierre de transición | Parcial | El puntero desde el workspace original fue verificado. Los sistemas y repositorios legacy siguen como referencias externas; no se autorizó retiro ni archivo. |
| 10 — Refinamiento | Pendiente | Conserva nueve tareas para evaluar fuentes locales, validar requisitos, adaptar contratos y crear o actualizar documentación activa. |

## Autoridad después del handover

- [`migration-plan.md`](./migration-plan.md) es la única guía activa y canónica del plan completo.
- [`mvp-publications-contract-proposal.md`](./mvp-publications-contract-proposal.md) es el contrato de diseño aprobado de la primera capacidad. Sus inventarios de implementación conservan cortes históricos; el estado de reentrada actual está en [`ai-handoff.md`](./ai-handoff.md) y no prueba disponibilidad externa.
- [`handover.md`](./handover.md) resume el punto de reentrada; leerlo no autoriza acciones.
- [`ai-handoff.md`](./ai-handoff.md) contiene el orden de lectura y el prompt para una sesión nueva.
- [`work-history/README.md`](./work-history/README.md) conserva hashes y procedencia de cinco copias históricas locales. Las copias no deben ejecutarse ni publicarse por inercia.
- El plan del workspace original ya fue sustituido por un puntero verificado a esta documentación.
- Si existe localmente, `odd/tasks/db-publications-schema.md` registra la unidad del issue #3; `odd/` no es parte del checkout público esperado.

## Límites de la Etapa 3

- `docs/archive/migration-sources/` es archivo local no normativo. Sólo su [wrapper público](../archive/migration-sources/README.md) forma parte del allowlist propuesto.
- El snapshot local `docs/archive/migration-sources/root/PLAN-MIGRACION-MONOREPO.md` refleja una captura histórica y no es autoridad actual.
- El último plan completo previo al handover se conserva localmente como `docs/migration/work-history/PLAN-MIGRACION-MONOREPO-before-handover.md`; su hash figura en el wrapper público.
- ADR, políticas y contratos del backend describen decisiones del diseño C# legado; no deciden automáticamente Supabase. Los contratos de usuarios no prueban autenticación implementada.
- OpenSpec y tareas preservan evidencia histórica de pruebas; no se afirma que esas pruebas pasen hoy.
- SQL, Postman, prompts, skills y wrappers archivados son referencias inertes y no deben ejecutarse ni cargarse automáticamente.

## Revisiones pendientes

1. **Corte histórico del issue #3:** la revisión de aquel diff y sus decisiones de entrega no describen automáticamente el trabajo actual. Al reingresar, inspeccionar Git de nuevo. `supabase/config.toml` permanece local e ignorado; los ignores reducen riesgo accidental, pero no son una auditoría ni purgan historial.
2. **Seguridad histórica:** revisar SQL, Postman, autenticación simulada y contratos antes de reutilizarlos; esto permanece en la Etapa 10.
3. **Visual, privacidad y licencias:** PDFs, diagramas e imágenes continúan en cuarentena local. Algunas imágenes pueden mostrar personas identificables; no están aprobadas para publicación.
4. **Producto fuera del MVP aprobado:** validar Screen Map, frontend y otros flujos. El archivo raw sigue mezclando propuestas, UI histórica, prompts y supuestos; no reabre el contrato de publicaciones ya aceptado.
5. **Implementación y operación por completar:** la verificación fechada confirmó las tres Edge Functions, lectura pública, CORS y rechazos anónimos en Cloud; la comparación posterior confirmó las 23 versiones locales en el historial remoto sin desajustes, pero no inspeccionó de forma independiente la semántica del esquema ni los datos. Por decisión explícita, la sesión editora/Auth/RLS queda pendiente. También se decidió no realizar una carga real porque dejaría una fila `content` y un objeto Blob sin endpoint ni autoridad aprobada de limpieza; la lectura pública de una imagen real permanece sin verificar. El frontend nuevo React + Vite también sigue pendiente. La evaluación semántica integral del material histórico permanece en la Etapa 10.

## Fuentes de control públicas

- [Plan canónico](./migration-plan.md)
- [Handoff para IA](./ai-handoff.md)
- [Handover de configuración](./handover.md)
- [Guía de referencias legacy](./legacy-reference.md)
- [Contrato aprobado de publicaciones MVP](./mvp-publications-contract-proposal.md)
- [Verificación de integración del backend MVP](../development/mvp-backend-integration-verification.md)
- [Advertencia del archivo](../archive/migration-sources/README.md)
- [Procedencia del historial local](./work-history/README.md)

El inventario `docs/migration/source-inventory.md` y el manifest `docs/migration/source-manifest.json` son evidencia local opcional e ignorada. Sólo deben consultarse con alcance de lectura explícito y no son requisitos para usar el checkout público.

Las operaciones actuales de la base local se describen en [`supabase/README.md`](../../supabase/README.md), mientras [`docs/development/local-environment.md`](../development/local-environment.md) conserva observaciones históricas del entorno. `supabase/config.toml` no forma parte de una entrega pública. Ningún documento autoriza publicar, desplegar o continuar con las capacidades pendientes.
