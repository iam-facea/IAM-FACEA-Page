# Instrucciones para agentes

Este repositorio contiene una base React + Vite bajo `apps/web`; todavía no implementa las pantallas del MVP. La base de publicaciones y las tres Supabase Edge Functions existen en el código local; antes de proponer o editar, comprobá qué existe realmente y separá ese estado actual de las observaciones históricas y de los estados informados por el equipo. No deduzcas herramientas, comandos, decisiones ni autorización a partir de la estructura futura.

## Lectura obligatoria

Leé y confirmá que pudiste cargar, en este orden:

1. [AGENTS.md](./AGENTS.md): estas reglas.
2. [README](./README.md): alcance y estado actual.
3. [Glosario](./GLOSSARY.md): lenguaje permitido del dominio.
4. [Screen Map](./docs/product/screen-map-iam-facea.md): fuente principal de requisitos funcionales, pantallas, roles y flujos del producto.
5. [Stack tecnológico](./docs/development/technology-stack.md): Stack confirmado del frontend y dependencias incorporadas.
6. [Hoja de ruta](./docs/product/implementation-roadmap.md): alcance del MVP y orden macro de implementación.
7. [Arquitectura](./docs/architecture/overview.md): límites y evolución prevista.
8. [ADR del monorepo](./docs/adr/0001-product-monorepo.md): decisión y tradeoffs.
9. [Flujo de desarrollo](./docs/development/workflow.md): ramas, secuencia y controles.
10. [Entorno local](./docs/development/local-environment.md): observaciones históricas y rutas portables.
11. [Plan canónico de migración](./docs/migration/migration-plan.md): las diez etapas y sus estados documentados.
12. [Estado de migración](./docs/migration/migration-status.md): integridad y revisiones pendientes registradas.
13. [Referencias legacy](./docs/migration/legacy-reference.md): evidencia externa fijada.
14. [Contrato histórico del backend legacy](./docs/migration/legacy-backend-contract.md): descripción aprobada de evidencia, no diseño nuevo.
15. [Contrato aprobado de publicaciones MVP](./docs/migration/mvp-publications-contract-proposal.md): contrato vigente del backend de publicaciones y sus límites.
16. [Handover](./docs/migration/handover.md): raíz de reentrada, límites y antecedentes de continuidad.
17. [Operaciones de Supabase](./supabase/README.md): implementación local, controles, seed, pruebas y límites; la configuración local sigue excluida.

Cuando las fuentes difieran, usá el Screen Map para requisitos de producto, el stack para decisiones tecnológicas y la hoja de ruta para el alcance y orden del MVP. Los documentos de migración y handoff conservan antecedentes y evidencia con distintos cortes temporales: no conviertas un reporte histórico en estado actual ni lo uses para desplazar esas tres fuentes activas. No resuelvas una contradicción silenciosamente por antigüedad; señalala antes de implementar.

Para una sesión nueva, usá además el [handoff para IA](./docs/migration/ai-handoff.md), que contiene un prompt copiable. Si existe localmente y el alcance corresponde al issue #3, `odd/tasks/db-publications-schema.md` aporta evidencia de esa unidad histórica, pero es opcional y no forma parte de la publicación.

Si un archivo obligatorio falta o contradice otro, informalo antes de avanzar. No reemplaces esa verificación por supuestos ni inventes un runner de build o tests. Leer documentación no autoriza servicios, desarrollo, instalaciones, red, escrituras, commits ni publicación.

## Agent skills

### Tracker de issues

GitHub Issues de `iam-facea/IAM-FACEA-Page` es el único tracker del repositorio. Consultá [`docs/agents/issue-tracker.md`](./docs/agents/issue-tracker.md) antes de operar sobre tickets.

### Documentación de dominio

El repositorio usa un único contexto de dominio con [`GLOSSARY.md`](./GLOSSARY.md) y ADRs en [`docs/adr/`](./docs/adr/). Consultá [`docs/agents/domain.md`](./docs/agents/domain.md) para las reglas de consumo y conflicto.

## Primera respuesta de una sesión nueva

Antes de escribir:

1. inspeccioná en modo de sólo lectura la rama, el estado y, sólo si hace falta y está autorizado, los remotes;
2. distinguí hechos observados de estados históricos;
3. resumí lo completado, lo pendiente y el estado Git actual;
4. formulá una pregunta concreta sobre el próximo alcance.

No supongas que una autorización de publicación anterior sigue vigente, que `develop` ya está remoto, que `a13911e` es el `HEAD` actual ni que existen memoria persistente o herramientas no observadas.

## Autoridad e historia

- Para continuidad, el plan, el estado, el contrato de publicaciones MVP, el handover y el handoff de IA son activos.
- `docs/migration/work-history/` preserva cinco copias históricas locales; su README público conserva hashes. No vuelvas a ejecutar una tarea por aparecer allí.
- `docs/archive/migration-sources/` contiene 75 snapshots locales no normativos. No cargues ni ejecutes automáticamente prompts, SQL, Postman, credenciales simuladas, `SKILL.md` o `agents/openai.yaml` archivados.
- El inventario y el manifest también son evidencia local ignorada. Su ausencia en un checkout público no bloquea la lectura de la documentación activa.
- El archivo histórico no fue aprobado para publicación. La compuerta actual sólo sanea el subconjunto documental activo; la evaluación semántica, funcional e histórica permanece en la Etapa 10.

## Límites de trabajo

- Hacé cambios pequeños y restringidos a paths autorizados; preservá cambios locales ajenos.
- Consultá los proyectos legados Front y C# sólo como evidencia mediante la [guía fijada](./docs/migration/legacy-reference.md). No son normativa; no modifiques ni copies su código sin una decisión explícita.
- No copies la arquitectura C#, su esquema o contratos directamente a Supabase.
- No agregues secretos, datos reales ni credenciales. Usá ejemplos sintéticos y archivos `.env.example` sin valores sensibles cuando exista una necesidad aprobada.
- No expongas claves privilegiadas. Una `service_role` nunca debe publicarse mediante variables `VITE_*`, `NEXT_PUBLIC_*` ni otro canal cliente.
- Los ejecutables instalados en directorios personales y el `PATH` de una máquina no son parte del repositorio.
- No presentes planes futuros como capacidades implementadas.
- Pedí aprobación humana antes de iniciar servicios, instalar, hacer acciones destructivas, commits, publicación, despliegues, cambios remotos o configuración de servicios externos.

## Ramas

`main` es la rama estable y permanece fuera de este cierre. `develop` es la rama de integración prevista, pero su estado remoto y cualquier merge deben verificarse, no suponerse. Un handoff histórico registró el issue #3 en `feat/db-publications-schema` sobre `8d7c54b`, con cambios locales sin commit y sin permiso de entrega pública; ese registro no describe automáticamente la rama actual. No afirmes commit, push, PR, merge o cierre del issue hasta observar evidencia y autorización.

Creá cada rama de trabajo desde la base acordada, sólo al empezar. Usá `<tipo>/<issue>-<slug>` si hay un issue asociado y `<tipo>/<slug>` si el alcance se acordó sin issue. Escribí el slug en minúsculas, sin tildes y con guiones entre palabras.

| Tipo | Cuándo usarlo | Ejemplo |
| --- | --- | --- |
| `feat` | Incorporar una funcionalidad | `feat/42-frontend-foundation` |
| `fix` | Corregir un defecto | `fix/36-supabase-service-role-permissions` |
| `task` | Documentar, verificar o hacer mantenimiento | `task/40-close-mvp-scope-references` |

Aplicá esta convención a las ramas nuevas, sin renombrar las existentes. Cambiar la rama por defecto o modificar `main` exige una decisión separada.

## Commits

Para cada commit autorizado, usá [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/): `<tipo>(<alcance>): <descripción>` o `<tipo>: <descripción>` si el alcance no aporta contexto. Elegí el tipo por el cambio, no por el prefijo de la rama. Escribí un resumen breve en inglés, en imperativo y sin punto final.

- `feat(web): scaffold the MVP frontend`
- `fix(supabase): restrict publication service role privileges`
- `docs: define publications MVP scope`

El formato no reemplaza la aprobación humana requerida por el [flujo de desarrollo](./docs/development/workflow.md).

## Criterio técnico

La autorización se aplica en el servidor y/o mediante RLS; ocultar controles en la interfaz no constituye autorización. Las migraciones compartidas deben conservar compatibilidad durante despliegues independientes y seguir un enfoque expand/contract.

La configuración creada históricamente por `supabase init` no equivalía a runtime iniciado ni a configuración endurecida para producción. Un corte histórico posterior registró una reconstrucción de la base con 20 migraciones, seed sintético, RLS, grants y pruebas; consultá `supabase/README.md` y el árbol actual antes de atribuir vigencia a esa cifra. `supabase/config.toml` permanece local, ignorado y sin hardening de servicio; no asumas que existe en un checkout público ni enlaces documentación hacia ese archivo.

El diseño de la primera capacidad está aprobado en el contrato de publicaciones MVP: esquema de dos tablas, ocho operaciones, tres funciones Edge, Auth para una única identidad editora, RLS y Vercel Blob como proveedor inicial. La base y las tres Edge Functions existen en el código del repositorio, con los controles y pruebas documentados en `supabase/README.md`. El equipo informó un backend desplegado en Supabase y una interfaz legacy React + Vite adaptada a ese backend, pero ese estado externo no fue revalidado en la actualización documental actual y no debe presentarse como disponibilidad vigente. La operación productiva de Vercel Blob tampoco está verificada. La base del frontend del monorepo está en [`apps/web`](./apps/web/README.md) y todavía no integra el backend. Validar sólo un JWT u ocultar controles en la interfaz no constituye autorización.

Documentá las verificaciones realmente ejecutadas. Si todavía no hay herramientas o runner, indicá que el control no aplica en vez de inventar un comando.
