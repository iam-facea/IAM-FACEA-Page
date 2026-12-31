# Operaciones locales de Supabase

El repositorio contiene 23 migraciones ordenadas para el esquema de publicaciones, controles de acceso, borrado lógico y RPC de `service_role` para las Edge Functions. `supabase/seed.sql` agrega tres fixtures sintéticos después de una reconstrucción local. Las tres Edge Functions (`images`, `publications`, `editor-publications`) que implementan las 8 acciones aprobadas existen localmente con pruebas unitarias y de integración HTTP.

> **Evidencia vigente:** la [verificación de integración del backend MVP](../docs/development/mvp-backend-integration-verification.md) registra los resultados observados el 2026-12-18 y los separa de reportes previos. Una consulta posterior de sólo lectura confirmó que las 23 versiones locales existen en el historial remoto sin desajustes; esa comparación no inspeccionó de forma independiente la semántica del esquema ni los datos Cloud.

## Rebuild the local database

> **Destructive and local only:** `supabase db reset --local` erases and reconstructs the local database. Never omit `--local`, and never use these instructions against Supabase Cloud.

From the repository root, run the reset only after explicitly authorizing local data loss:

```sh
supabase db reset --local
```

Un reset aplica en orden la cadena de 23 migraciones y después ejecuta `supabase/seed.sql`. El seed es idempotente para sus identificadores fijos y contiene sólo datos sintéticos. Crea una publicación publicada, una en borrador y una eliminada lógicamente. El fixture eliminado y su contenido referenciado permanecen almacenados; el seed invoca el trigger de borrado lógico existente y nunca los purga físicamente.

En la verificación del 2026-12-18, el reset explícitamente autorizado aplicó las 23 migraciones y el seed sintético. La suite posterior pasó 54/54 pruebas pgTAP en 6 archivos.

The local `supabase/config.toml` remains ignored and unmodified. Its generated Auth defaults are local development defaults, not a hardened production configuration.

## Run the database tests

The exact observed runner is:

```sh
supabase test db
```

The pgTAP files under `supabase/tests/` open a transaction and finish with `ROLLBACK`, so their synthetic users and product fixtures do not persist. Tests whose expectations depend on a complete product-table result set truncate `public.publication` and `public.content` inside that transaction; rollback restores the local seed afterward. The suite does not use seed presence as proof that the schema works.

Migrations are ordered schema history. Do not edit an already applied migration to change behavior; add a later migration and test the public database seam instead.

## Access model

### Public reads

`public.read_publications(p_id, p_limit, p_cursor_date, p_cursor_id)` is the narrow SQL adapter consumed by the public Edge Function. It does not add another HTTP endpoint. The function returns exactly six fields:

1. `id`
2. `title`
3. `description`
4. `category`
5. `publication_date`
6. `image_url`

Passing `p_id` performs detail lookup. Omitting it performs a list ordered by `(publication_date DESC, id DESC)`, with a default limit of 20, an allowed range of 1–51 (where 51 enables the Edge Function to fetch `limit + 1` for cursor calculation on a 50-item page), and an optional complete `(p_cursor_date, p_cursor_id)` cursor pair.

The function is `SECURITY DEFINER` with an empty `search_path`. Because its owner may bypass RLS, it uses fully qualified tables and explicitly enforces `status = 'published' AND deleted_at IS NULL`; this is defense in depth rather than a replacement for table RLS. Execute is granted only to `anon` and `authenticated` after revoking `PUBLIC`, while both roles remain unable to select the raw product tables.

An earlier migration temporarily introduced an owner-rights public view during prepublication TDD. The later access migration drops that view and installs this function without rewriting applied history. The final product schema contains no database views.

### Editorial reads and writes

The private singleton `app_private.editor_configuration` stores one allowed Supabase Auth subject. Its default `editor_subject` is `NULL`, so editorial access fails closed until an actual authenticated user is provisioned and configured.

For the exact configured subject, RLS permits reading live publications. Content reads permit unreferenced content and content referenced by a live publication; content retained by a soft-deleted publication is preserved but excluded from editorial reads. Authenticated publication writes are limited to approved business columns. Direct content creation, technical timestamp changes, direct physical deletion, and private configuration changes remain unavailable to client roles.

Soft deletion is exposed through `public.soft_delete_publication(uuid)`. The guarded function checks the exact configured subject, while the table trigger converts the targeted delete into a retained row and preserves its content reference. This is a single-editor gate, not a general role system.

## Local fail-closed editor configuration

The tracked migrations leave `app_private.editor_configuration.editor_subject` as `NULL`, so a reconstructed local database fails closed until a separately approved administrator configures an Auth subject. The team reported that Cloud received a provisioned editor and closed open signup, but this update did not revalidate that external configuration, email delivery, or password recovery.

For an authorized environment, a trusted database administrator may adapt this template after provisioning the user. Replace the placeholder with the actual authenticated user's UUID; do not run the placeholder itself and do not add credentials to the repository.

```sql
BEGIN;

UPDATE app_private.editor_configuration
SET editor_subject = '<actual-authenticated-user-uuid>'::uuid
WHERE singleton;

COMMIT;
```

This update configures one exact subject only. It does not create an Auth user, email flow, role hierarchy, or recovery mechanism.

## Edge Functions and image storage

The repository implements all three Edge Functions under `supabase/functions/` covering the 8 approved MVP actions:

- `_shared/storage.ts`: `StorageAdapter` interface (`store` and `delete`).
- `_shared/memory_storage_adapter.ts`: deterministic in-memory storage adapter for zero-network testing.
- `_shared/vercel_blob_storage_adapter.ts`: production server-side Vercel Blob adapter using `BLOB_READ_WRITE_TOKEN`.
- `_shared/image_validator.ts`: validates multipart images by inspecting magic bytes (JPEG `FF D8 FF`, PNG `89 50 4E 47`, WebP `RIFF...WEBP`), enforcing a strict 5 MiB size limit, and parsing image headers to enforce maximum 4096×4096 dimensions.
- `_shared/cursor.ts`: Base64url unpadded versioned keyset cursor codec for public `(publicationDate, id)` and editorial `(updatedAt, id)` tuples.
- `_shared/publication_validator.ts`: strict validators for limits (1..50, default 20), UUIDs, `PublicationCreate`, and `PublicationReplace`.
- `images/`: Action 8 (`POST /functions/v1/images`), multipart upload, exact editor session authorization, storage upload, insertion into `public.content`, and compensatory storage deletion on database failure.
- `publications/`: Public endpoints without session:
  - Action 1: `GET /functions/v1/publications` (keyset pagination, default 20, max 50, nextCursor).
  - Action 2: `GET /functions/v1/publications/{id}` (6-field public projection, 404 for draft/deleted/nonexistent).
- `editor-publications/`: Editorial endpoints requiring valid session matching `get_editor_subject()`:
  - Action 3: `GET /functions/v1/editor-publications` (keyset pagination by `(updatedAt, id)`, both draft/published, no deleted).
  - Action 4: `GET /functions/v1/editor-publications/{id}` (full editorial projection with `image.id`).
  - Action 5: `POST /functions/v1/editor-publications` (creates draft, checks image availability, sets Argentine date default, returns 201 + `Location`).
  - Action 6: `PUT /functions/v1/editor-publications/{id}` (full replacement, checks image reassignment, returns 200).
  - Action 7: `DELETE /functions/v1/editor-publications/{id}` (idempotent soft deletion, returns 204 No Content).

### Opt-in persistent local image storage

Vercel Blob remains the default when `PUBLICATION_IMAGE_STORAGE` is unset. For local development only, the images function can instead use the local Supabase Storage service and its existing Docker volume. This does not change editor authentication or authorization: configure the normal local editor identity first. Do not use this mode with hosted Supabase.

Before starting the function, explicitly create a **public** bucket named `publication-images-local` in the local Supabase Studio Storage UI. Do not add anonymous insert, update, or delete policies; a public bucket permits public reads, not anonymous writes. The application does not create the bucket at startup. Use only the local Studio, and never create it in Cloud as part of this procedure.

Configure the local `images` function environment through the local function-serving mechanism, without committing or sharing environment files or secrets:

- `PUBLICATION_IMAGE_STORAGE=supabase-local` selects local storage; omit it to retain the existing Blob default.
- `LOCAL_PUBLICATION_IMAGE_ORIGIN=http://127.0.0.1:54321` is an example browser-facing local API origin; use the actual local API port. Only HTTP `localhost` or `127.0.0.1` origins are accepted, with no userinfo, path, query or fragment.
- `SUPABASE_URL` is the separate server-side API URL supplied to the function: local loopback, `http://kong:8000`, or `http://supabase_kong_<local-project>:8000`. Hosted URLs are rejected in local mode.
- `SUPABASE_SERVICE_ROLE_KEY` is supplied server-side by the local runtime. Never put it in frontend variables, source files, documentation examples, or client code. Local mode does not require `BLOB_READ_WRITE_TOKEN`.

Objects survive function restarts through the existing local Storage volume, not through the function process. Persistence across database reset, stack removal, volume deletion, or bucket recreation is not guaranteed; those operations can affect unrelated local data and require separate authorization. Actual Docker persistence and public reads need a separate integration verification.

### Run Edge Function tests

Run the Deno test suite using the verified containerized runtime:

```sh
MSYS_NO_PATHCONV=1 docker run --rm -v "$PWD:/app" -w /app denoland/deno:2.1.4 deno test supabase/functions/
```

En la verificación del 2026-12-18, este runner pasó 117/117 pruebas.

## Estado de integración Cloud

El entorno seleccionado es el proyecto `cpeeairlzggsxbhurdas`. La [matriz central de verificación](../docs/development/mvp-backend-integration-verification.md) registra la evidencia fechada y evita duplicar detalles operativos en esta guía.

- Las tres Edge Functions fueron observadas activas y con `verify_jwt=false`: `publications` v3, `images` v4 y `editor-publications` v4.
- La lectura pública y el preflight CORS respondieron `200`; las solicitudes editoriales anónimas de lectura y carga respondieron `401` antes de mutar estado.
- Una ejecución posterior de sólo lectura de `supabase migration list --linked` confirmó las 23 versiones locales en el historial remoto, sin versiones exclusivas de un lado ni desajustes. Esta evidencia compara historia de migraciones; no inspecciona por sí sola la semántica efectiva del esquema ni los datos remotos.
- Por decisión explícita de la persona usuaria, la verificación con una sesión editora segura y las reglas Auth/RLS permanece pendiente. Los rechazos anónimos `401` continúan verificados.
- Por decisión explícita de la persona usuaria, no se realizó una carga real: produciría una fila `content` y un objeto Blob persistentes, mientras el MVP no expone borrado ni existe autoridad aprobada para limpiar huérfanos. La lectura pública de una imagen real permanece sin verificar en este entorno.

## Límites actuales

- El esquema local, RLS, grants, lectura pública acotada, borrado lógico, seed sintético y las 23 migraciones existen en el repositorio.
- Las 8 acciones están implementadas por las tres Edge Functions y la suite Deno pasó 117/117 en el corte fechado.
- La correspondencia de las 23 versiones de migración está verificada por historial, sin inspección independiente de la semántica del esquema ni de los datos remotos. La verificación autenticada de editor/RLS permanece pendiente por decisión explícita.
- El adaptador de Vercel Blob existe, pero no se realizó una carga real por el estado persistente sin limpieza autorizada que generaría; la lectura pública de una imagen real permanece sin verificar.
- No existe todavía un frontend nuevo bajo `apps/web`; React + Vite es la dirección confirmada.
- Ninguna clave privilegiada `service_role` debe publicarse ni exponerse por canales cliente.
