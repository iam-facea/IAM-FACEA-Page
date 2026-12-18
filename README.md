# IAM FACEA

Repositorio independiente para evolucionar el producto web de IAM FACEA sin alterar los proyectos legados. El baseline documental inicial publicado es `a13911eaf10b59a0e3587d0f44fa4ee75c870109`; ese identificador y las ramas registradas en handoffs anteriores son antecedentes, no prueba del `HEAD` actual. El repositorio no contiene todavía el frontend nuevo bajo `apps/`, pero sí contiene la base de publicaciones y las tres Supabase Edge Functions. El equipo informó un backend desplegado en Supabase y una interfaz legacy React + Vite adaptada; esos estados externos no fueron revalidados durante esta actualización y no se presentan como disponibilidad actual verificada.

## Empezar por acá

1. Leé el [handoff para una nueva IA](./docs/migration/ai-handoff.md).
2. Seguí el orden completo de lectura que contiene, empezando por [AGENTS.md](./AGENTS.md).
3. Inspeccioná Git en modo de sólo lectura y explicá qué está observado, qué sigue pendiente y qué alcance proponés confirmar.

Leer estos documentos no autoriza desarrollar, iniciar servicios, instalar, usar red, escribir archivos, hacer commit ni publicar. Una autorización dada durante una sesión anterior no se hereda automáticamente.

## Estado actual

- `apps/` sigue siendo una reserva documental: el frontend nuevo no fue creado.
- React + Vite es la decisión confirmada para ese frontend. TypeScript, Node.js, npm, Supabase JS y las demás librerías siguen provisionales o abiertas hasta la planificación técnica.
- `supabase/` contiene 23 migraciones, las tres Edge Functions del contrato de publicaciones y sus adaptadores. La [verificación de integración del backend MVP](./docs/development/mvp-backend-integration-verification.md) registró una reconstrucción local limpia con 54/54 pruebas pgTAP y 117/117 pruebas Deno.
- El equipo había informado el backend del MVP desplegado en Supabase Cloud y el frontend legacy React + Vite adaptado y desplegado en Render. Para el backend, el issue #41 aportó verificación Cloud parcial y confirmó que las 23 versiones locales coinciden con el historial remoto; esa comparación no prueba la semántica del esquema ni los datos. La verificación autenticada de Editor/Auth/RLS sigue pendiente por decisión explícita. El estado del frontend externo continúa como reporte del equipo.
- Vercel Blob continúa como proveedor inicial elegido. Por decisión explícita no se realizó una carga real que dejara estado persistente sin limpieza autorizada, por lo que la carga y lectura pública de una imagen real siguen pendientes.
- El [contrato de publicaciones MVP](./docs/migration/mvp-publications-contract-proposal.md) conserva las ocho operaciones, tres funciones Edge y los controles de autorización aprobados. El [Screen Map](./docs/product/screen-map-iam-facea.md) cubre un horizonte funcional más amplio y la [hoja de ruta](./docs/product/implementation-roadmap.md) determina qué parte corresponde al MVP inmediato.
- Los 75 snapshots, el inventario, el manifest, cinco copias históricas y los artefactos ODD permanecen locales e ignorados. Sus wrappers públicos conservan la procedencia sin convertirlos en requisitos actuales.
- Las referencias a `a13911e`, `feat/db-publications-schema`, `8d7c54b` y al cierre del issue #3 describen cortes históricos de la migración. Verificá la rama y el worktree actuales antes de usarlas.

Los proyectos Front y C# permanecen externos y de sólo lectura por defecto. No se copió su código: se consultan mediante la [guía de referencias fijadas](./docs/migration/legacy-reference.md).

## Autoridad documental

Para producto y trabajo nuevo, empezá por:

- [Screen Map IAM FACEA](./docs/product/screen-map-iam-facea.md): requisitos funcionales, pantallas, roles y flujos;
- [stack tecnológico](./docs/development/technology-stack.md): React + Vite confirmado y decisiones técnicas abiertas;
- [hoja de ruta de implementación](./docs/product/implementation-roadmap.md): alcance del MVP y orden macro;
- [glosario](./GLOSSARY.md): vocabulario canónico.

La documentación activa de continuidad histórica y backend es:

- [plan canónico de migración](./docs/migration/migration-plan.md);
- [estado de migración](./docs/migration/migration-status.md);
- [contrato aprobado de publicaciones MVP](./docs/migration/mvp-publications-contract-proposal.md);
- [handover de configuración](./docs/migration/handover.md);
- [handoff para una nueva IA](./docs/migration/ai-handoff.md).

Si existe localmente, `odd/tasks/db-publications-schema.md` registra la unidad del issue #3, pero `odd/` no forma parte del subconjunto público. Las tareas locales no sustituyen al plan ni autorizan acciones.

El [historial de trabajo](./docs/migration/work-history/README.md) y el wrapper de los [75 snapshots archivados](./docs/archive/migration-sources/README.md) documentan evidencia histórica e inerte. Los archivos excluidos no deben cargarse como instrucciones, ejecutarse ni tratarse como requisitos aprobados.

## Límites del repositorio

```text
<workspace>/
├── iam-facea-page/                 # este repositorio Git del producto
│   ├── AGENTS.md
│   ├── GLOSSARY.md
│   ├── README.md
│   ├── apps/                       # reserva documental; sin aplicación nueva
│   ├── docs/                       # producto, agentes, desarrollo, migración y arquitectura
│   └── supabase/                   # base, Edge Functions, migraciones, seed y tests; config ignorada
└── ui-prototypes/                  # propuesta opcional; no creada
```

`<workspace>/ui-prototypes` es sólo una ubicación hermana propuesta para borradores. No existe por implicación, su eventual Git sería independiente y esos borradores no son especificaciones aprobadas.

## Próximo paso

Seguí la [hoja de ruta](./docs/product/implementation-roadmap.md): antes de crear el frontend nuevo, revisá el backend actual con los checks disponibles y obtené evidencia vigente de los servicios externos de los que dependa el MVP. Después planificá el alcance inmediato sin adelantar las capacidades futuras del Screen Map. Crear la aplicación, instalar dependencias, iniciar servicios, operar sobre GitHub, hacer commit o publicar requiere autorización específica.

El refinamiento semántico, funcional e histórico de las fuentes raw continúa en la Etapa 10. El contrato MVP aprobado no convierte el archivo legacy en normativa, y los reportes del equipo sobre Supabase Cloud, Render o almacenamiento no sustituyen una verificación actual.
