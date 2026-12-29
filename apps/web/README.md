# Frontend de IAM FACEA

`apps/web` es la base de React y Vite del MVP. Por ahora sólo renderiza una pantalla base localizada; no requiere variables de entorno, credenciales ni Supabase.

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

- `npm run dev`: inicia Vite con recarga en desarrollo.
- `npm run preview`: sirve localmente el resultado del último build; no es un servidor de producción.
- `npm test`: verifica el idioma predeterminado y el catálogo alternativo con el runner integrado de Node.js.

## Dependencias iniciales

- **React y React DOM:** renderizado de la aplicación.
- **Vite y su plugin de React:** servidor de desarrollo, Fast Refresh y build.
- **TypeScript y tipos de React, React DOM y Node.js:** validación del código y de la configuración de Vite.
- **i18next y react-i18next:** textos fijos en español por defecto y en inglés como alternativa. Agregá las mismas claves a ambos catálogos en `src/i18n/locales/` y consumilas con `useTranslation()`. Esta base no incluye un selector de idioma ni traduce el contenido editorial.

Las librerías de navegación, estilos, Supabase, pruebas del MVP y calidad ya están seleccionadas en el [alcance del MVP](../../docs/product/mvp-scope.md). Se incorporarán al implementar los flujos que las usen. Este paquete todavía no implementa las pantallas del MVP ni configura CI/CD.
