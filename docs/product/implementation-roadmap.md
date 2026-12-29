# Hoja de ruta de implementación de IAM FACEA

Esta hoja de ruta separa el orden de trabajo de las decisiones de stack. Conserva la secuencia macro acordada, las ramas funcionales posteriores y la migración institucional como un bloque con calendario independiente.

> **Corte documental:** 15/12/2026. El orden es una guía de planificación y no afirma que las capacidades del [Screen Map](screen-map-iam-facea.md) pertenezcan al MVP inmediato.

## Secuencia macro

```mermaid
flowchart TD
    A["Actualizar Screen Map"]
    B["Confirmar stack y decisiones abiertas<br/>Evaluar solución de i18n"]
    R["Revisar backend actual<br/>Resolver pendientes técnicos"]
    M["Horizonte 1 — MVP inmediato<br/>Refinamiento mínimo del alcance"]
    Q["Grill-with-docs focalizado<br/>Sólo si queda una duda; no iniciado"]
    D["Crear nuevo frontend"]
    S["Crear skill HTML a React"]
    CI["Configurar CI/CD"]
    E["Finalizar MVP simplificado<br/>Aplicando buenas prácticas"]
    AG["Refinar AGENTS.md según el flujo de desarrollo aprendido"]
    C["Horizonte 2 — Wayfinder<br/>Decisiones de evolución interdependientes"]
    F["Gestión de usuarios y autenticación"]
    G["Panel de Herramientas"]
    A --> B --> R --> M
    M --> D
    M --> S
    M --> CI
    M -.->|Sólo si persiste una duda de alcance| Q
    Q -.-> D
    D --> E
    S -.->|Apoyo al desarrollo| D
    CI -.-> E
    E --> AG --> C --> F --> G
    subgraph PUB["Evolución de Publicaciones"]
        P1["Refinar MVP de Publicaciones<br/>Contemplar futura Media Gallery"]
        P2["Editor de contenido estilo Notion"]
        P3["Media Gallery"]
        P4["Estadísticas de Publicaciones"]
        P1 --> P2 --> P3 --> P4
    end
    subgraph MUS["Coritario Digital / Música"]
        M1["Documentación y Screen Map propio"]
        M2["Diseño de pantallas"]
        M3["Implementación del módulo"]
        M1 --> M2 --> M3
    end
    subgraph WEB["Otras funcionalidades"]
        W1["Completar y mejorar las pantallas públicas"]
        W2["Nuevos módulos y herramientas"]
    end
    G --> P1
    G --> M1
    G --> W1
    G --> W2
    subgraph HOST["Migración y despliegue institucional — calendario independiente"]
        H1["Supabase Cloud a Supabase Self-hosted"]
        H2["Migrar base de datos y autenticación"]
        H3["Reevaluar almacenamiento de imágenes"]
        H4["Configurar infraestructura universitaria"]
        H5["Validación y cierre de la migración"]
        H1 --> H2 --> H3 --> H4 --> H5
    end
    classDef prep fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef mvp fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef auth fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef pub fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef music fill:#fce7f3,stroke:#db2777,color:#831843
    classDef other fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef hosting fill:#e5e7eb,stroke:#64748b,color:#334155
    class A,B,R,M,Q,S,CI prep
    class D,E,AG mvp
    class C,F,G auth
    class P1,P2,P3,P4 pub
    class M1,M2,M3 music
    class W1,W2 other
    class H1,H2,H3,H4,H5 hosting
```

## Criterio de lectura

- El horizonte inmediato avanza desde la actualización documental hasta el MVP simplificado con el menor refinamiento necesario. Wayfinder no es un requisito previo.
- Si después de consultar la documentación queda una pregunta concreta de alcance, se puede abrir un `grill-with-docs` focalizado mediante una autorización separada. Esta hoja de ruta no lo inicia.
- La skill HTML a React y CI/CD apoyan la creación y validación del frontend dentro de ese horizonte inmediato.
- El segundo horizonte incorpora Wayfinder para ordenar decisiones de evolución que tengan dependencias entre sí; después continúan Gestión de usuarios y autenticación, el Panel de Herramientas y las ramas funcionales.
- La migración y el despliegue institucional tienen su propia secuencia y su momento se decide de manera independiente. El diagrama no los coloca como consecuencia automática de completar las ramas funcionales.

## Etapas de preparación

### 1. Actualizar Screen Map

Mantener la referencia funcional de pantallas, roles, permisos y flujos. El [Screen Map IAM FACEA](screen-map-iam-facea.md) describe un horizonte más amplio que el MVP inmediato.

### 2. Confirmar stack, librerías e i18n

Partir de React + Vite como decisión confirmada para el frontend nuevo y registrar qué piezas de la base son provisionales y qué librerías permanecen abiertas. La fuente técnica vigente es el [stack tecnológico](../development/technology-stack.md).

### 3. Revisar el backend actual

Antes de crear el nuevo frontend:

- ejecutar las pruebas existentes de pgTAP y Deno;
- revisar las migraciones SQL locales y su correspondencia con Cloud;
- verificar la carga productiva de imágenes y la configuración de Vercel Blob;
- revisar RLS, permisos, CORS y contratos consumidos por el frontend;
- identificar y resolver pendientes relevantes sin rediseñar innecesariamente el backend.

El backend Cloud y el frontend legacy desplegado son estados informados por el equipo; estas verificaciones deben producir evidencia actual antes de usarlos como base de implementación.

### 4. Preparar el MVP inmediato

El trabajo inmediato requiere sólo el refinamiento mínimo necesario para crear el nuevo frontend, preparar la skill de apoyo para transformar referencias HTML en React y configurar CI/CD con verificaciones acordes al runtime que efectivamente se cree. Wayfinder no bloquea este horizonte.

GitHub Issues de `iam-facea/IAM-FACEA-Page` es el tracker ya seleccionado. Sus reglas operativas están en la [guía del tracker](../agents/issue-tracker.md); este documento no autoriza escrituras remotas. Si la documentación deja una pregunta concreta de alcance, se puede proponer un `grill-with-docs` focalizado antes de implementar esa parte, pero no se inicia por defecto ni como ceremonia general.

### 5. Usar Wayfinder en el segundo horizonte

Después del MVP simplificado y del refinamiento de `AGENTS.md`, Wayfinder puede ordenar decisiones de evolución interdependientes, por ejemplo entre Gestión de usuarios y autenticación, el Panel de Herramientas y las ramas funcionales posteriores. Se apoya en GitHub Issues como tracker; no reemplaza la fuente de verdad ni convierte sus convenciones futuras en configuración instalada.

## MVP simplificado

El MVP simplificado debe aprovechar el backend existente para implementar:

- Landing Page;
- lectura pública de publicaciones;
- edición básica de publicaciones con una imagen y descripción;
- los demás campos y reglas ya disponibles que correspondan a ese alcance;
- protección de la edición mediante el acceso autorizado existente o un mecanismo equivalente;
- validación de integración, pruebas y funcionamiento del MVP.

En la Landing del MVP, la vista previa de **Publicaciones** es la única [sección dinámica](../../GLOSSARY.md): obtiene su contenido del backend. Las vistas previas de otras secciones que se incluyan tendrán contenido estático del frontend. Su conversión a secciones dinámicas se evaluará en etapas posteriores.

El editor avanzado, la Media Gallery y la gestión completa de usuarios pertenecen a etapas posteriores.

## Refinamiento de AGENTS.md

Una vez finalizado y refinado el MVP simplificado, revisar [AGENTS.md](../../AGENTS.md) con la experiencia real del desarrollo. Incorporar únicamente convenciones, contexto y controles que hayan demostrado utilidad antes de avanzar con Gestión de usuarios y autenticación y, luego, con el Panel de Herramientas.

## Ramas posteriores

### Evolución de Publicaciones

1. Refinar el MVP de Publicaciones contemplando la futura Media Gallery.
2. Incorporar un editor de contenido estilo Notion.
3. Implementar Media Gallery.
4. Incorporar estadísticas de Publicaciones.

### Coritario Digital / Música

1. Crear su documentación y Screen Map independiente.
2. Diseñar sus pantallas.
3. Implementar el módulo.

### Otras funcionalidades

- Completar y mejorar las pantallas públicas.
- Desarrollar nuevos módulos y herramientas según la prioridad acordada.

El Panel de Herramientas funciona como nexo de acceso a los módulos administrativos. Estas ramas expresan un orden macro y no una dependencia técnica estricta entre todos sus trabajos.

## Migración y despliegue institucional

Este bloque se ejecutará cuando la institución defina el momento adecuado y la infraestructura universitaria esté disponible. Su calendario es independiente del avance de las ramas funcionales; no debe adelantarse ni postergarse por inferencia a partir de su posición visual.

La secuencia propia es:

1. pasar de Supabase Cloud a Supabase Self-hosted;
2. migrar base de datos y autenticación;
3. reevaluar el almacenamiento de imágenes;
4. configurar la infraestructura universitaria;
5. validar y cerrar la migración.

El trabajo debe contemplar políticas, Edge Functions, almacenamiento multimedia, infraestructura, backups y validación final.

## Referencias

- [Screen Map IAM FACEA](screen-map-iam-facea.md): requisitos funcionales, pantallas, roles y flujos.
- [Stack tecnológico](../development/technology-stack.md): decisiones confirmadas, provisionales y abiertas.
- [Tracker de issues](../agents/issue-tracker.md): uso aprobado de GitHub Issues en `iam-facea/IAM-FACEA-Page` y controles de operación.
- Diseños HTML y `design_system.html`: referencias visuales.
- [Ruta de implementación y migración IAM FACEA (Legacy)](https://app.notion.com/p/Ruta-de-implementaci-n-y-migraci-n-IAM-FACEA-Legacy-3ec43099ac8d80caae6fddbec6cfea49?pvs=21): antecedente de planificación, no orden vigente del nuevo desarrollo.
