# Documentación de dominio

IAM FACEA usa un único contexto de dominio. El vocabulario canónico vive en [`GLOSSARY.md`](../../GLOSSARY.md) y las decisiones arquitectónicas aceptadas viven en [`docs/adr/`](../adr/).

## Antes de explorar o proponer

1. Leé `GLOSSARY.md` y usá sus términos, incluidas las palabras que marca para evitar.
2. Leé los ADR pertinentes al área de trabajo.
3. Para producto, tecnología y secuencia, consultá respectivamente el [Screen Map](../product/screen-map-iam-facea.md), el [stack tecnológico](../development/technology-stack.md) y la [hoja de ruta](../product/implementation-roadmap.md).
4. Tratá contratos legacy, handoffs y documentos de migración como evidencia con corte temporal, no como reemplazo automático de las fuentes activas.

No crees `GLOSSARY-MAP.md`, glosarios por subdirectorio ni ADRs preventivos. El glosario contiene lenguaje de dominio, no detalles de implementación.

## Conflictos

Señalá una contradicción antes de diseñar o implementar; no la ocultes eligiendo silenciosamente una fuente.

- Si una propuesta usa un sinónimo que el glosario evita, nombrá el término canónico.
- Si contradice un ADR, identificá el ADR y explicá qué decisión tendría que reabrirse.
- Si el Screen Map describe una capacidad amplia y el contrato de publicaciones MVP define una versión más acotada, usá la hoja de ruta para determinar el alcance inmediato y mantené visible la diferencia.
- Si documentación histórica afirma que React + Vite, las Edge Functions o el despliegue estaban pendientes, separá ese corte histórico del estado local actual y de los estados externos informados por el equipo.
- Un despliegue de Supabase o una interfaz legacy adaptada que el equipo haya informado no equivale a una verificación actual. Tampoco asumas que Vercel Blob funciona hoy en producción.
