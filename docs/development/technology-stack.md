# Stack tecnológico de IAM FACEA

Este documento separa las decisiones técnicas del orden de implementación. Distingue lo confirmado, lo provisional y lo todavía abierto para evitar que una propuesta se interprete como una dependencia aprobada.

> **Corte documental:** 15/12/2026. El despliegue legacy y el entorno Cloud se registran según el estado informado por el equipo; no fueron revalidados por red durante esta actualización documental.

## Lectura rápida

| Área | Estado | Decisión o evidencia actual |
| --- | --- | --- |
| Frontend nuevo | Confirmado | React + Vite. La evaluación entre Vite y Next.js queda cerrada. |
| Base del frontend | Provisional | TypeScript, Node.js, npm y Supabase JS deben confirmarse al crear la aplicación. |
| Librerías | Abierto | Router, estilos, pruebas, calidad y demás dependencias se elegirán con evidencia durante la planificación técnica. |
| Internacionalización | Confirmado para el MVP | `i18next` + `react-i18next`, con catálogos separados en español e inglés. |
| Backend Cloud y frontend legacy | Informado, no revalidado | El equipo reporta el backend del MVP de Publicaciones en Supabase Cloud y el frontend legacy React + Vite adaptado y desplegado en Render. |
| Vercel Blob | Operación no verificada | Es el proveedor inicial elegido para imágenes; su funcionamiento productivo debe verificarse. |
| Nuevo frontend del monorepo | Pendiente | `apps/` no contiene todavía una aplicación ejecutable ni existe `apps/web/`. |

## Estado existente informado

El equipo confirmó como estado operativo previo que el backend del MVP de Publicaciones fue migrado a Supabase Cloud y que el frontend legacy React + Vite fue adaptado a ese backend y desplegado en Render. Esta actualización no ejecutó pruebas remotas ni comprobaciones de disponibilidad, configuración o versión; por eso ese estado se conserva como **informado, no revalidado**.

La evidencia local del repositorio sí muestra la base documental y técnica de Supabase, mientras que `apps/` continúa reservado para aplicaciones futuras y no contiene un frontend ejecutable.

## Backend

La base técnica existente contempla:

- Supabase Cloud y PostgreSQL.
- Supabase Auth para autenticación.
- Row Level Security (RLS), migraciones SQL y acceso mediante API REST/RPC.
- Edge Functions en TypeScript sobre Deno.
- Supabase CLI y Docker para desarrollo local.
- pgTAP y pruebas de Deno como herramientas de verificación del backend.

### Almacenamiento de imágenes

Vercel Blob es el proveedor inicial elegido. Su estado operativo en producción no fue verificado en esta actualización y debe comprobarse antes de depender de cargas reales, secretos o contratos de almacenamiento.

## Nuevo frontend

### Decisión confirmada

El nuevo frontend se construirá con **React + Vite**. Esta decisión reemplaza las referencias históricas que todavía presentaban Vite y Next.js como alternativas abiertas.

### Base provisional

Las siguientes piezas forman una base razonable, pero no quedan aprobadas por este documento:

- TypeScript.
- Node.js.
- npm.
- Supabase JS.

Deberán confirmarse durante la planificación técnica y al crear la aplicación, verificando compatibilidad con el backend y con el flujo de desarrollo real.

### Librerías pendientes de evaluación

La existencia de una biblioteca en proyectos previos no obliga a incorporarla al nuevo frontend. Entre las dependencias a evaluar se encuentran:

- React Router DOM u otra solución de enrutamiento.
- Tailwind CSS u otra estrategia de estilos.
- Vitest, Testing Library y JSDOM para pruebas de componentes.
- Playwright para pruebas de navegación o integración.
- ESLint y las reglas de calidad correspondientes.
- PostCSS y Autoprefixer si la estrategia de estilos los requiere.
- Cobertura V8 y SonarCloud si se justifican en el flujo de calidad.

La selección debe ocurrir en la etapa de planificación técnica; este documento no instala dependencias ni fija un conjunto obligatorio.

## Internacionalización

El MVP usará `i18next` con `react-i18next` y catálogos separados para español (`es`) e inglés (`en`). Los textos fijos del sitio —incluidos los de la interfaz y el contenido institucional estático— deberán quedar en una carpeta de traducciones, separados de los componentes. La aplicación deberá crear y configurar esos catálogos: la biblioteca no los genera ni traduce el contenido automáticamente.

## Documentos relacionados

- [Screen Map IAM FACEA](../product/screen-map-iam-facea.md): alcance funcional amplio, pantallas, roles y flujos.
- [Hoja de ruta de implementación](../product/implementation-roadmap.md): secuencia macro, ramas de trabajo y momento de las decisiones.
