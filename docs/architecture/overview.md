# Arquitectura inicial

La arquitectura del producto todavía no tiene un frontend nuevo bajo `apps/`, pero ya contiene el backend de publicaciones: 23 migraciones versionadas y las tres Edge Functions aprobadas. La [verificación de integración del backend MVP](../development/mvp-backend-integration-verification.md) registró 54/54 pruebas pgTAP y 117/117 pruebas Deno en local, controles Cloud parciales y correspondencia 23/23 entre el historial local y remoto. Esa correspondencia no prueba la semántica del esquema ni los datos; Editor/Auth/RLS autenticado y la carga y lectura pública de una imagen real siguen pendientes por decisión explícita. El frontend legacy React + Vite adaptado continúa como estado informado por el equipo. Este mapa separa el producto nuevo, la evidencia local, los estados externos informados y los repositorios legados.

## Mapa actual

```text
Contenedor local sin Git
└── iam-facea-page (este repositorio independiente)
    ├── documentación activa y glosario
    ├── archivo documental no normativo de la Etapa 3
    ├── apps/ (reserva documental, sin `apps/web` ni aplicación ejecutable)
    └── supabase/ (23 migraciones versionadas, tres Edge Functions, seed y pruebas; config local ignorada)

Workspace legado original (externo, sólo lectura)
├── Front
└── C#
```

No se trasladan automáticamente código, historial, datos ni decisiones desde el legado. La copia allowlisted de la Etapa 3 preserva fuentes documentales byte a byte, según el [wrapper público del archivo](../archive/migration-sources/README.md). Las capturas y `docs/migration/source-inventory.md` permanecen locales, excluidos de Git hasta completar su revisión; pueden no existir en un clon. Esos snapshots aportan evidencia, pero no son contratos activos: su evaluación y refinamiento corresponden a la Etapa 10, sin posponer los controles mínimos necesarios para no publicar información sensible ahora.

## Evolución prevista

| Área | Estado | Dirección |
|---|---|---|
| Web | React + Vite confirmado; aplicación nueva no creada | Crear `apps/web` según el [stack vigente](../development/technology-stack.md) y la [hoja de ruta](../product/implementation-roadmap.md). |
| Referencia legacy | Externa; adaptación informada por el equipo, no revalidada | No incorporar `apps/web-current` ni copiar el legado sin una necesidad aceptada. |
| Datos y backend | 23 migraciones versionadas y tres Edge Functions presentes; verificación local completa y Cloud parcial registrada en el issue #41 | Mantener visible que el match 23/23 cubre historial, no semántica ni datos; completar Editor/Auth/RLS autenticado y la prueba real de imagen sólo bajo una decisión y autoridad separadas. |
| CI y despliegue del frontend nuevo | No configurados | Diseñar cuando exista la aplicación y haya comandos reales. |
| GitHub | Los hashes y ramas del issue #3 son un corte histórico | Inspeccionar Git al reingresar mediante el [handoff para IA](../migration/ai-handoff.md); cualquier entrega requiere autorización y evidencia actuales. |

## Límites operativos

Las aplicaciones se podrán desplegar independientemente. Un despliegue no debe requerir que todas cambien al mismo tiempo; las migraciones seguirán expand/contract para tolerar versiones coexistentes.

La autorización se garantiza en el servidor y/o con políticas RLS. La visibilidad de un botón o una ruta en la interfaz no concede ni revoca acceso. Las credenciales privilegiadas permanecen del lado servidor: una clave `service_role` nunca puede exponerse con prefijos públicos como `VITE_` o `NEXT_PUBLIC_`.

La [guía de Supabase](../../supabase/README.md) separa los cortes de evidencia. **Corte histórico del issue #3:** la CLI 2.122.0 primero sólo había generado configuración y luego se reconstruyeron 20 migraciones con un seed sintético; las pruebas y el lint locales documentados pasaron en ese momento. Ese corte no describe el árbol actual ni prueba disponibilidad externa. Hoy Git versiona 23 migraciones y el código de las tres Edge Functions. La [verificación del issue #41](../development/mvp-backend-integration-verification.md) confirmó la reconstrucción local, los controles Cloud acotados y el match 23/23 del historial remoto, sin inspección independiente de la semántica del esquema ni de los datos. `supabase/config.toml` permanece local, ignorado y sin constituir evidencia de hardening.

El [contrato de publicaciones MVP](../migration/mvp-publications-contract-proposal.md) aprueba dos tablas, ocho operaciones y tres funciones Edge: `publications` para lectura pública, `editor-publications` para CRUD editorial e `images` para carga. La base implementa `read_publications` como helper SQL público, acotado a la proyección de seis campos y paginación aprobadas; no es una función Edge, un endpoint ni una novena operación. Las tres funciones existen en el repositorio y se organizan en módulos funcionales pequeños, sin cadenas redundantes controller/service/repository. El adaptador de almacenamiento conserva una frontera real: Vercel Blob es el proveedor productivo elegido, pero su operación no fue verificada; las pruebas usan un adaptador local o fake.

La lectura SQL pública permite sólo filas `published` no eliminadas y no concede acceso directo a las tablas. Las migraciones conservan `editor_subject = NULL` como default local fail-closed y las pruebas usan identidades sintéticas transaccionales con rollback. El equipo informó una identidad editora aprovisionada y signup cerrado en Supabase Cloud, pero esa configuración externa no fue revalidada en esta actualización. Vercel Blob y las URLs públicas siguen dentro del diseño aprobado; la operación productiva de Blob no está verificada. Los defaults locales generados no prueban la configuración ni la preparación de un entorno externo.

El legado conserva valor como evidencia histórica, no como modelo a copiar. **Corte histórico:** la indicación de revisar y cerrar localmente el tramo de base del issue #3 describía la reentrada de esa unidad y ya no es el próximo paso vigente. La continuidad actual está en la [hoja de ruta](../product/implementation-roadmap.md) y el [handoff para IA](../migration/ai-handoff.md); ambos exigen revalidar Cloud, el frontend legacy adaptado y Blob antes de presentarlos como capacidades operativas actuales.

## Decisiones relacionadas

- [ADR 0001: monorepo del producto](../adr/0001-product-monorepo.md)
- [Reserva para aplicaciones](../../apps/README.md)
- [Flujo de desarrollo](../development/workflow.md)
