# Stack tecnológico de IAM FACEA

Este documento separa las decisiones técnicas del orden de implementación. Distingue las decisiones del MVP de las dependencias que ya se incorporaron al frontend.

> **Corte documental:** 15/12/2026. El despliegue legacy y el entorno Cloud se registran según el estado informado por el equipo; no fueron revalidados por red durante esta actualización documental.

## Lectura rápida

| Área | Estado | Decisión o evidencia actual |
| --- | --- | --- |
| Frontend nuevo | Confirmado | React + Vite. La evaluación entre Vite y Next.js queda cerrada. |
| Base del frontend | Implementada | TypeScript, Node.js 22 LTS y npm 10; instalación reproducible con `npm ci`. |
| Otras librerías del MVP | Seleccionadas, no instaladas | El [alcance del MVP](../product/mvp-scope.md#stack-confirmado) registra la selección; se incorporan al implementar sus flujos. |
| Internacionalización | Base implementada | `i18next` + `react-i18next`, con catálogos separados en español e inglés. |
| Backend Cloud y frontend legacy | Informado, no revalidado | El equipo reporta el backend del MVP de Publicaciones en Supabase Cloud y el frontend legacy React + Vite adaptado y desplegado en Render. |
| Vercel Blob | Operación no verificada | Es el proveedor inicial elegido para imágenes; su funcionamiento productivo debe verificarse. |
| Nuevo frontend del monorepo | Base ejecutable | [`apps/web`](../../apps/web/README.md) compila sin credenciales; las pantallas del MVP siguen pendientes. |

## Estado existente informado

El equipo confirmó como estado operativo previo que el backend del MVP de Publicaciones fue migrado a Supabase Cloud y que el frontend legacy React + Vite fue adaptado a ese backend y desplegado en Render. Esta actualización no ejecutó pruebas remotas ni comprobaciones de disponibilidad, configuración o versión; por eso ese estado se conserva como **informado, no revalidado**.

La base y las Edge Functions de Supabase están en el repositorio. La base de `apps/web` todavía no las consume.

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

### Entorno y dependencias iniciales

La [guía de `apps/web`](../../apps/web/README.md) detalla los requisitos, la instalación y el build. El issue #42 incorpora React, React DOM, TypeScript, Vite, el plugin de React, los tipos y la base de internacionalización; el lockfile registra las versiones exactas.

Supabase JS, React Router, Tailwind, las herramientas de pruebas del MVP y ESLint siguen siendo parte de la selección del MVP, pero esta base no las instala sin un uso. Para la selección completa, consultá el [alcance del MVP](../product/mvp-scope.md#stack-confirmado).

## Internacionalización

La base del MVP usa `i18next` con `react-i18next`. Los catálogos de textos fijos en `apps/web/src/i18n/locales/` están separados de los componentes: español (`es`) por defecto e inglés (`en`) como alternativa. La biblioteca no traduce automáticamente el contenido editorial.

## Documentos relacionados

- [Screen Map IAM FACEA](../product/screen-map-iam-facea.md): alcance funcional amplio, pantallas, roles y flujos.
- [Hoja de ruta de implementación](../product/implementation-roadmap.md): secuencia macro, ramas de trabajo y momento de las decisiones.
