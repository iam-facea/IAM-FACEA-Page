# Tracker de issues

GitHub Issues de `iam-facea/IAM-FACEA-Page` es el único tracker de trabajo de este repositorio. Los issues y sus relaciones deben consultarse o modificarse allí; no se usa un tracker local alternativo.

## Controles de operación

- No ejecutes `gh`, GitHub API ni otra acción remota sin aprobación humana explícita para esa operación.
- Antes de la primera escritura remota de una sesión, confirmá que el destino sea exactamente `iam-facea/IAM-FACEA-Page`.
- Crear, editar, comentar, etiquetar, asignar, cerrar o vincular issues requiere autorización vigente.
- Los pull requests no son una superficie de solicitudes ni de triage: **PRs as a request surface: no**.
- Usá las dependencias nativas de GitHub Issues cuando estén disponibles. Si no lo están, registrá `Blocked by: #<n>` en el cuerpo del issue sin inventar otra fuente de verdad.
- No hay configuración de triage: la skill correspondiente no está instalada y no se crean ni reservan etiquetas de triage.

## Convenciones futuras de Wayfinder

Estas convenciones sólo aplican si Wayfinder se activa expresamente en un alcance posterior y se autorizan las escrituras remotas. No crean issues ni etiquetas por sí mismas.

- Un mapa se representa con un issue principal; sus unidades se enlazan como sub-issues cuando GitHub lo permita.
- Las dependencias se expresan con relaciones nativas `blocked by`; el fallback textual anterior se usa sólo si esa capacidad no está disponible.
- La frontera de trabajo contiene sub-issues abiertos, sin responsable y sin bloqueadores abiertos.
- Las etiquetas `wayfinder:map` y `wayfinder:<tipo>` son convenciones posibles, no configuración instalada ni autorización para emitirlas.
