# Horizonte 1 — Alcance del MVP de IAM FACEA

El MVP integra la Landing, la lectura pública de Publicaciones y la gestión de Publicaciones para una única persona editora. Se usan los diseños HTML actuales como referencia visual, sin rediseñar las pantallas desde cero. En la Landing, **Publicaciones es la única sección dinámica**.

Este documento registra el refinamiento de la [issue #40](https://github.com/iam-facea/IAM-FACEA-Page/issues/40), hija de la [#39 — Horizonte 1](https://github.com/iam-facea/IAM-FACEA-Page/issues/39). La [hoja de ruta](implementation-roadmap.md) delimita el horizonte, el [Screen Map](screen-map-iam-facea.md) describe los flujos y el [contrato de Publicaciones](../migration/mvp-publications-contract-proposal.md) define la integración. Un control presente en un HTML no amplía por sí solo el alcance.

## Recorridos integrados

| Recorrido | Comportamiento del MVP |
| --- | --- |
| **Público** | Landing → listado público paginado → detalle. También se puede abrir el detalle directamente desde las publicaciones recientes de la Landing. No requiere iniciar sesión. Sólo las publicaciones publicadas y no eliminadas aparecen en las listas y se pueden abrir por URL directa. |
| **Editorial** | Landing → Login → Gestión de Publicaciones. No hay un Panel de Herramientas intermedio. Desde el listado se puede crear, editar y eliminar lógicamente. La cuenta existente inicia sesión con Supabase Auth; el backend aplica la autorización editorial. |

### Landing

Se conservan **todos los bloques del diseño actual**, incluidos Hero, Nosotros, Publicaciones, Histórico, Actividades, Donaciones, Redes Sociales y el pie de página. Publicaciones recientes obtiene datos del backend. El resto se sirve como contenido estático del frontend; mostrar una vista previa no implica construir su pantalla o módulo independiente. No se dejan enlaces a pantallas que no forman parte del MVP. Convertir esos bloques en secciones dinámicas se evaluará en etapas posteriores.

### Publicaciones

- **Lectura pública:** se muestran título, descripción, categoría, fecha y una imagen. El listado usa la paginación y el orden del backend. No se incorporan controles de búsqueda, filtros u orden manual que requieran capacidades no soportadas.
- **Gestión editorial:** el listado incluye borradores y publicaciones publicadas, pero no las eliminadas. Al crear o editar se usa un formulario con título, descripción, categoría, fecha editorial y una imagen. La fecha puede omitirse al crear y es obligatoria al actualizar, según el contrato. Los estados son **Borrador** y **Publicada**; eliminar quita la publicación de la vista sin purgarla ni ofrecer restauración.
- **Vista previa editorial:** se puede revisar el contenido antes de publicar, reutilizando la presentación del detalle público. La vista previa no publica ni expone un borrador a visitantes; el modo editorial no se habilita por un parámetro en una URL pública.
- **Copiar enlace:** el detalle público permite copiar su URL. No agrega campos ni endpoints, no aparece en la vista previa editorial y no incluye tarjetas enriquecidas ni integraciones con redes sociales.

## Pantallas y referencias HTML

El repositorio compartido indicado por el equipo es [iam-facea/FACEA-screen-design](https://github.com/iam-facea/FACEA-screen-design). Las rutas de la tabla son relativas a la carpeta de diseños `Diseño Pantallas Facea` de la copia local relevada; los archivos se encontraron allí. **Pendiente:** comprobar su ubicación en el repositorio compartido y el acceso del equipo. No se verificaron recursos remotos del HTML.

| Pantalla | Referencia funcional | Archivo HTML |
| --- | --- | --- |
| Landing y sección de Publicaciones | [#12](https://github.com/iam-facea/IAM-FACEA-Page/issues/12), [#18](https://github.com/iam-facea/IAM-FACEA-Page/issues/18) | `01_Usuario_Comun_UC/1_Landing_Page.html` |
| Listado público | [#14](https://github.com/iam-facea/IAM-FACEA-Page/issues/14) | `01_Usuario_Comun_UC/3_Publicaciones/3.2_Listado_de_Publicaciones (MVP).html` |
| Detalle público | [#15](https://github.com/iam-facea/IAM-FACEA-Page/issues/15) | `01_Usuario_Comun_UC/3_Publicaciones/3.3_Detalle_de_Publicacion (MVP).html` |
| Login | [#21](https://github.com/iam-facea/IAM-FACEA-Page/issues/21) | `02_Todos_Usuarios_Autenticados_TU/1_Login.html` |
| Listado editorial | [#27](https://github.com/iam-facea/IAM-FACEA-Page/issues/27) | `03_Usuario_Editor_UE/1_Gestion_de_Publicaciones/1.1_Listado_de_Publicaciones (MVP).html` |
| Crear publicación | [#28](https://github.com/iam-facea/IAM-FACEA-Page/issues/28) | `03_Usuario_Editor_UE/1_Gestion_de_Publicaciones/1.2_Crear_Publicacion (MVP).html` |
| Editar publicación | [#28](https://github.com/iam-facea/IAM-FACEA-Page/issues/28) | `03_Usuario_Editor_UE/1_Gestion_de_Publicaciones/1.2_Crear_Editar_Publicacion (MVP).html` |

## Idiomas

**Español por defecto, inglés como alternativa.** Los textos fijos de la interfaz y los textos institucionales estáticos se mantienen en una carpeta aparte, con catálogos `es` y `en` consumidos por `i18next` y `react-i18next`. No se escriben esos textos directamente en los componentes. Las publicaciones se muestran como fueron escritas; traducir contenido editorial queda para después del MVP.

## Stack confirmado

| Área | Selección |
| --- | --- |
| Frontend | React, TypeScript y Vite |
| Entorno y paquetes | Node.js LTS y npm |
| Estilos y navegación | Tailwind CSS y React Router (`react-router-dom`) |
| Integración | `@supabase/supabase-js` |
| Internacionalización | `i18next` y `react-i18next` |
| Pruebas | Vitest, Testing Library y JSDOM; Playwright para navegador |
| Calidad | ESLint y `typescript-eslint` |

Las versiones exactas se fijan al preparar el frontend; este documento no instala dependencias ni inicia servicios.

## Límites del MVP

- Sin Panel de Herramientas, Mi Perfil, registro abierto ni gestión de usuarios. La recuperación de contraseña no se implementa en este frontend, por decisión explícita de la #39, aunque figure en el contrato histórico de la capacidad.
- Sin editor por bloques, Media Gallery, múltiples imágenes, programación, expiración, restauración ni rediseño del backend.
- La skill HTML → React, CI/CD y la validación final siguen siendo entregables del Horizonte 1, no de la #40.
