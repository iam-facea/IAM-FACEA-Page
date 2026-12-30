# Frontend de IAM FACEA

`apps/web` contiene la Landing localizada. La vista previa consulta el listado público de Supabase sin sesión ni credenciales. Esta entrega no incluye la pantalla de detalle.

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

## Dependencias iniciales

- **React y React DOM:** renderizado de la aplicación.
- **React Router:** dependencia instalada para una entrega posterior; esta Landing no usa rutas de detalle.
- **Vite y su plugin de React:** servidor de desarrollo, Fast Refresh y build.
- **Tailwind CSS 3:** compila las clases del HTML de referencia sin usar el script CDN del prototipo.
- **TypeScript y tipos de React, React DOM y Node.js:** validación del código y de la configuración de Vite.
- **i18next y react-i18next:** textos fijos en español por defecto y en inglés como alternativa. Agregá las mismas claves a ambos catálogos en `src/i18n/locales/` y consumilas con `useTranslation()`. La Landing incluye selector de idioma y no traduce el contenido editorial.

Las librerías de navegación, estilos, Supabase, pruebas del MVP y calidad ya están seleccionadas en el [alcance del MVP](../../docs/product/mvp-scope.md). Se incorporarán cuando sean necesarias y exista autorización. Este paquete no configura CI/CD.
