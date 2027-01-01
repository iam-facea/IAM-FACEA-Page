# Frontend de IAM FACEA

`apps/web` contiene la Landing localizada y el listado público en `/publicaciones`. La vista previa, el listado y el detalle consultan las rutas públicas de Supabase sin sesión ni credenciales. El listado carga páginas con el cursor opaco del servidor; la búsqueda, categoría y orden alternativo se aplican solamente a publicaciones ya cargadas. La tarjeta central de la vista previa y las tarjetas del listado abren `/publicaciones/:id`, que también admite acceso directo. El servidor de despliegue debe devolver el HTML de la aplicación para rutas desconocidas (SPA fallback).

El acceso en `/login` usa una cuenta existente de Supabase Auth y conduce a `/editor/publicaciones`. La autorización editorial la decide el servidor en cada página; iniciar sesión no garantiza acceso. Cerrar sesión termina la sesión de este navegador y avisa si Supabase no pudo revocarla en el servidor. El listado sólo consulta con sesión y envía el JWT y la clave pública. No hay registro, recuperación ni edición en estas pantallas. Configurá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con la URL y clave pública del proyecto en el entorno de Vite; nunca uses claves privilegiadas en el cliente. La configuración se incorpora al build y es pública. La búsqueda, la categoría, el estado y el orden se aplican sólo a las publicaciones cargadas. El menú visual de cada tarjeta y los controles de Nueva publicación y Perfil muestran el diseño, deshabilitados hasta que existan sus flujos. El perfil usa un avatar genérico. La atribución «Editada por» muestra `--` porque la API no devuelve la identidad de edición. Los controles usan los glifos Material Symbols Outlined de los HTML de diseño, con la fuente de Google Fonts ya declarada en `index.html`.

## Instalar y compilar desde un checkout limpio

Usá **Node.js 22 LTS** (22.12 o superior dentro de la línea 22) y **npm 10**. Al entrar a `apps/web`, los gestores compatibles con `.nvmrc` pueden seleccionar la línea de Node indicada. El proyecto registra la versión de npm usada en `packageManager` y rechaza runtimes fuera de rango.

Desde la raíz del repositorio:

```sh
cd apps/web
node --version
npm --version
npm ci
npm run build
```

`npm ci` instala según `package-lock.json`; el build comprueba los tipos con TypeScript y genera `apps/web/dist/`.

## Desarrollo local

Configurá `VITE_SUPABASE_URL` con la URL base de Supabase local (sin `/functions/v1`) en el entorno de Vite. No incluyas claves: la solicitud pública no envía `apikey` ni `Authorization`. Si falta la configuración o falla la consulta, la sección muestra el estado de indisponibilidad. Iniciar Supabase requiere autorización separada.

Con la función `publications` servida en Supabase local, desde `apps/web`:

```sh
VITE_SUPABASE_URL=http://127.0.0.1:54321 npm run dev -- --host 127.0.0.1
```

- `npm run dev`: inicia Vite con recarga en desarrollo.
- `npm run preview`: sirve localmente el resultado del último build; no es un servidor de producción.
- `npm test`: verifica los catálogos y los estados y contrato de la vista previa de publicaciones con el runner integrado de Node.js y respuestas simuladas.

## Regresión de detalle en Chrome

Con las dependencias ya instaladas, Node.js 22 y Chrome instalado, desde la raíz del repositorio (ajustá la ruta al ejecutable):

```sh
CHROME_BIN="/ruta/al/ejecutable/chrome" node apps/web/test/publication-detail-browser.mjs
```

En PowerShell: `$env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'; node apps/web/test/publication-detail-browser.mjs`. La prueba inicia Vite y Chrome headless temporalmente en loopback, utiliza una publicación sintética y un portapapeles simulado, bloquea solicitudes externas y no necesita Supabase ni escribe en la base. Comprueba el detalle en español a 320 px, la visibilidad del botón Compartir, la ausencia de desbordamiento horizontal y la URL copiada mediante un clic real de DevTools. También verifica el recorrido Landing → listado → detalle → listado, el cursor anónimo, el reintento de carga sin perder tarjetas, el filtrado local, la grilla de una, dos y tres columnas y el estado público de no encontrado con respuestas sintéticas. Al finalizar cierra los procesos y elimina su perfil temporal. No requiere instalar dependencias adicionales.

## Regresión editorial en Chrome

Desde `apps/web` con Node.js 22, las dependencias instaladas y Chrome disponible:

```sh
CHROME_BIN="/ruta/al/ejecutable/chrome" node test/editor-publications-browser.mjs
```

La prueba usa Vite y un backend sintetizado en una sesión temporal de loopback. Verifica el inicio de sesión, el rechazo sin permisos, los desplegables públicos y editoriales y su efecto sobre los datos cargados, los glifos de los controles y que las acciones aún no implementadas estén deshabilitadas, a 320 px y en escritorio. No requiere cuentas ni acceso a Supabase.

## Dependencias iniciales

- **React y React DOM:** renderizado de la aplicación.
- **React Router:** rutas públicas de Landing y detalle.
- **Vite y su plugin de React:** servidor de desarrollo, Fast Refresh y build.
- **Tailwind CSS 3:** compila las clases del HTML de referencia sin usar el script CDN del prototipo.
- **TypeScript y tipos de React, React DOM y Node.js:** validación del código y de la configuración de Vite.
- **i18next y react-i18next:** textos fijos en español por defecto y en inglés como alternativa. Agregá las mismas claves a ambos catálogos en `src/i18n/locales/` y consumilas con `useTranslation()`. La Landing incluye selector de idioma y no traduce el contenido editorial.

Las librerías de navegación, estilos, Supabase, pruebas del MVP y calidad ya están seleccionadas en el [alcance del MVP](../../docs/product/mvp-scope.md). Se incorporarán cuando sean necesarias y exista autorización. Este paquete no configura CI/CD.
