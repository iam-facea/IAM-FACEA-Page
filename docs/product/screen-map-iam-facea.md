# Screen Map IAM FACEA

<aside>
📌

**DOCUMENTACIÓN VIGENTE — al 15/12/2026.**

Referencia funcional principal del proyecto para el equipo y la IA: pantallas, requisitos, roles, permisos y flujos de navegación. Su contenido está sujeto a cambios. Los estados registrados corresponden a la fecha de revisión o exportación de la versión correspondiente.

</aside>

## Criterios de interpretación de la documentación

La versión exportada en Markdown está destinada a servir como referencia funcional para el desarrollo del sistema. En esa versión se omiten intencionalmente las imágenes y los borradores visuales del documento original. Los flujos de navegación se representan mediante diagramas Mermaid y las referencias visuales vigentes se encuentran en los diseños de Stitch y los archivos HTML correspondientes.

**Nota sobre recursos visuales:** se retiraron únicamente los embeds de imágenes rotos que dependían de archivos no disponibles de la exportación de Notion. Se conservaron las referencias a los diseños HTML, Stitch y Excalidraw para ubicar la evidencia visual correspondiente.

La documentación del proyecto debe interpretarse teniendo en cuenta la finalidad de cada recurso:

- **Screen Map IAM FACEA:** referencia principal de los requisitos funcionales, las pantallas y sus comportamientos.
- **Diseños HTML:** referencia principal para la implementación visual de las pantallas.
- **Diagramas Mermaid:** representación de los flujos de navegación y las relaciones entre pantallas.
- **[Stack tecnológico](../development/technology-stack.md):** referencia para las tecnologías confirmadas, provisionales y pendientes de decisión.
- **[Hoja de ruta de implementación](implementation-roadmap.md):** referencia para las prioridades, etapas y orden macro de desarrollo.
- **[Convenciones y metodología de desarrollo IAM FACEA](https://app.notion.com/p/Convenciones-y-metodolog-a-de-desarrollo-IAM-FACEA-43743099ac8d8100ad4ac334c1f88b25?pvs=21):** referencia para los criterios de trabajo y desarrollo.
- **Código existente del proyecto:** referencia para conocer el estado real de la implementación.

Los documentos identificados como históricos podrán consultarse como antecedentes, pero no deberán interpretarse como especificaciones técnicas vigentes.

Ante contradicciones relevantes entre las distintas fuentes, se deberá solicitar una aclaración antes de tomar decisiones que modifiquen los requisitos del proyecto.

### Alcance de las funcionalidades futuras

El Screen Map contempla tanto funcionalidades actuales como propuestas de futuras ampliaciones del sistema.

La inclusión de una funcionalidad en este documento no implica que forme parte del MVP inmediato ni que deba implementarse en la etapa actual. Este mapa describe un alcance funcional más amplio, incluidas ampliaciones futuras. El alcance, las prioridades y el orden de implementación se establecen en la [hoja de ruta de implementación](implementation-roadmap.md), mientras que las decisiones técnicas se registran en el [stack tecnológico](../development/technology-stack.md).

Las funcionalidades futuras deberán tenerse en cuenta al tomar decisiones de diseño y arquitectura, sin que ello implique desarrollar anticipadamente herramientas que todavía no están contempladas en la etapa correspondiente.

## Convenciones del Proyecto

Estas convenciones son buenas prácticas orientativas para mantener la coherencia del proyecto. No establecen una arquitectura técnica obligatoria y pueden adaptarse según las necesidades de cada pantalla.

#### Diseño y consistencia visual

La identidad visual vigente (paleta de colores, tipografías, estilos gráficos y elementos de marca) se define en los diseños de Stitch, sus archivos HTML de referencia y las implementaciones vigentes. Las referencias visuales históricas del Screen Map no deberán utilizarse como especificaciones de marca ni prevalecer sobre dichos diseños.

- Los diseños HTML disponibles en `Diseño Pantallas Facea` constituyen la referencia visual principal para las pantallas que ya cuentan con diseño.
- El archivo `Diseño Pantallas Facea/design_system.html` es la referencia visual adicional de Design System & Styleguide.
- Al implementar cada pantalla, se buscará respetar sus diseños HTML en distribución, estilos, tipografías, colores, elementos visuales y comportamiento.
- Se mantendrá la coherencia entre la interfaz pública y los paneles administrativos, tomando en cuenta la identidad visual del proyecto y los componentes existentes.
- Los formularios y elementos de interacción procurarán una experiencia consistente y clara.

#### Nomenclatura y numeración de pantallas

Los nombres y la numeración de las pantallas deberán mantener coherencia entre el Screen Map y los archivos HTML de referencia. Los grupos de usuarios se identificarán mediante dos dígitos y sus siglas (UC, TU, UE, UA y UT). La numeración de módulos, pantallas, subpantallas y variantes será jerárquica e independiente dentro de cada grupo.

Los diagramas Mermaid utilizarán los mismos nombres funcionales, estados y relaciones de navegación, sin incorporar numeración ni rutas de archivos. Las referencias HTML se conservarán en las fichas correspondientes.

Las secciones integradas en otras pantallas podrán disponer de una ficha funcional independiente sin requerir un archivo HTML propio. Las secciones de Publicaciones y Actividades y Departamentos integradas en la Landing Page comparten su diseño HTML.

La numeración tiene una finalidad documental y organizativa; no impone la estructura de URLs, componentes ni rutas de implementación.

#### Reutilización de componentes

- Antes de crear un componente nuevo, se revisarán los componentes ya existentes para evaluar si pueden reutilizarse o adaptarse.
- Se priorizará la reutilización cuando permita mantener coherencia y evitar duplicaciones innecesarias, sin comprometer la fidelidad al diseño HTML.
- La organización concreta de los componentes se decidirá durante la implementación según las necesidades reales del proyecto; no se exige una estructura predeterminada.

#### Gestión del contenido

- Se procurará mantener el contenido independiente de su presentación visual para facilitar cambios futuros.
- Se buscará reutilizar los recursos multimedia y evitar duplicaciones innecesarias.
- Al gestionar o eliminar recursos, se tendrá en cuenta si otros contenidos del sistema los utilizan.

#### Organización y evolución

- Se procurará separar las responsabilidades de presentación, gestión de información y reglas funcionales.
- Las decisiones de arquitectura y tecnología se definirán en la etapa de implementación, considerando el código existente y los requisitos actuales.
- Las convenciones podrán revisarse conforme evolucione IAM FACEA.

Documento de Arquitectura de Pantallas

<aside>
☝🏽

## Estructura

- **Nombre pantalla**
- **Diseño de referencia**: archivo HTML correspondiente, cuando esté disponible.
- **Objetivo**: ¿Qué problema resuelve la pantalla?
- **Usuario**: ¿Quién puede acceder?
- **Información mostrada**: Información principal.
    - ¿En qué sección del Estatuto Oficial de IAM FACEA se basa esta información?
- **Acciones disponibles**: ¿Qué puede hacer el usuario?
- **Tipo de interacción**:
    - Contenido estático (información fija que no cambia).
    - Contenido dinámico (información obtenida o modificada mediante el *backend* y la base de datos).
- **Navegación**: ¿Desde qué pantalla se llega y hacia dónde se puede ir?
- **Estado**:
    - 💡 En idea
    - 🎨 Diseñada
    - 🟡 En desarrollo
    - ⚪ Pendiente
    - 🔵 Terminada
- **Observaciones**:

**Vigencia de los estados de las pantallas**

Los estados registrados en este documento corresponden al avance de las pantallas a la fecha de generación de esta versión de la documentación.

A partir de dicha fecha, los estados podrán haber cambiado como consecuencia del avance del proyecto.

</aside>

---

## Flujos

### Mapa general de navegación — Mermaid

Vista global consolidada a partir de los cinco diagramas específicos de usuario común, editor, tesorero, administrador y usuarios autenticados, y de los estados vigentes de las fichas de pantalla. Los módulos compartidos se representan una sola vez. Para conocer las acciones, variantes y condiciones de navegación de cada módulo, consultar su diagrama específico.

```mermaid
flowchart TD
  subgraph UC["Usuario común"]
    L["Landing Page · Diseño"]
    H["Histórico · En idea"]
    PS["Publicaciones (sección Landing Page) · Diseño"]
    PL["Listado de Publicaciones · Diseño"]
    PD["Detalle de Publicación · Diseño"]
    AS["Actividades y Departamentos (sección Landing Page) · Diseño"]
    AL["Listado de Actividades y Departamentos · En idea"]
    AD["Detalle de Actividad o Departamento (modal) · En idea"]
    D["Donaciones · En idea"]
    SOCIAL["Redes Sociales (sección Landing Page) · Diseño"]
    T["Tienda · Sin estado confirmado"]
    TP["Producto específico · Sin estado confirmado"]
    C["Carrito · Sin estado confirmado"]
    CP["Confirmar pedido · Sin estado confirmado"]
    EXP["Experiencias de alumnos · En idea"]
    PDF["Descarga del Estatuto Oficial en PDF"]
    L --> H
    L --> PS
    PS -->|Ver más| PL
    PS --> PD
    PL --> PD
    PD --> PL
    L --> AS
    AS -->|Ver más| AL
    AL --> AD
    AD -->|Cerrar modal| AL
    AS -.->|Acceso directo histórico; por confirmar| AD
    L --> D
    H --> D
    D --> PDF
    L --> T
    T --> TP
    T --> C
    TP --> C
    C --> CP
    L -.->|Ubicación por definir| EXP
  end
  subgraph TU["Acceso y usuarios autenticados"]
    LOGIN["Login · Diseño"]
    REG["Completar Registro (Invitación) · Diseño"]
    REC["Recuperar Contraseña · Diseño"]
    NEW["Nueva Contraseña · Diseño"]
    PANEL["Panel de Herramientas · Diseño"]
    COR["Administración del Coritario · En idea"]
    PANEL -.->|Usuarios autorizados| COR
    PERF["Mi Perfil · Diseño"]
    MFA["Autenticación en dos factores · Propuesta futura"]
    OUT["Cerrar sesión"]
    LOGIN -->|Olvidé mi contraseña| REC
    REC -->|Enlace por correo| NEW
    NEW --> LOGIN
    REG -->|Activar cuenta| LOGIN
    LOGIN -->|Autenticación correcta| PANEL
    LOGIN -.-> MFA
    PANEL --> PERF
    PERF --> OUT
    PANEL --> OUT
    OUT --> LOGIN
  end
  subgraph UE["Editor"]
    EP["Listado de Publicaciones · Diseño"]
    EDIT["Crear / Editar Publicación · Diseño"]
    ML["Media Library (Biblioteca de Recursos) · Diseño"]
    SEL["Modal de Selección de Recursos · Diseño"]
    GI["Gestión institucional · Sin estado confirmado"]
    CFG["Configuración · Sin estado confirmado"]
    GRV["Gestor de Recursos Visuales · Propuesta futura"]
    EP --> EDIT
    EDIT -->|Guardar o regresar| EP
    EDIT -->|Seleccionar recursos| SEL
    SEL -->|Confirmar o cancelar| EDIT
    GRV --> SEL
    GRV -->|Utilizar recursos existentes| ML
  end
  subgraph UA["Administrador"]
    UL["Lista de Usuarios · Diseño"]
    UG["Crear / Editar Usuario · Diseño"]
    INV["Enviar o reenviar invitación por correo"]
    UD["Detalle de usuario · Sin estado confirmado como pantalla independiente"]
    DEN["Acceso denegado · Sin estado confirmado"]
    VIS["Cantidad de visitantes · Sin estado confirmado"]
    UL --> UG
    UG -->|Guardar o cancelar| UL
    UG --> INV
    UL -.-> UD
    DEN -->|Volver al panel| PANEL
    DEN --> OUT
  end
  subgraph UT["Tesorero"]
    ST["Stock · Sin estado confirmado"]
    PR["Crear o editar producto · Sin estado confirmado"]
    MS["Manejo de stock · Sin estado confirmado"]
    ENC["Gestión de encargos · Sin estado confirmado"]
    PED["Pedidos recibidos · Sin estado confirmado"]
    RV["Reporte de ventas · Sin estado confirmado"]
    XLS["Exportación a Excel"]
    ST --> PR
    ST --> MS
    ST --> ENC
    ST --> PED
    ST --> RV
    RV --> XLS
  end
  subgraph EXT["Servicios externos"]
    RS["Redes sociales · Instagram y YouTube"]
    WA["WhatsApp"]
  end
  L --> LOGIN
  L --> SOCIAL
  SOCIAL -->|Perfil o publicación específica| RS
  L -->|Otros enlaces sociales| RS
  CP --> WA
  D -->|Contacto y colaboración| WA
  PED -->|Gestión de pedidos| WA
  PANEL -->|Permisos de editor| EP
  PANEL -->|Permisos de editor| ML
  PANEL -.-> GI
  PANEL -.-> CFG
  PANEL -.->|Propuesta futura| GRV
  PANEL -->|Permisos de administrador| UL
  PANEL -.->|Permisos insuficientes| DEN
  PANEL -.-> VIS
  PANEL -.->|Permisos de tesorería| ST
  INV --> REG
  classDef design fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef unknown fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef social fill:#fce7f3,stroke:#db2777,color:#831843
  classDef whatsapp fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef action fill:#ffffff,stroke:#64748b,color:#334155,stroke-dasharray: 4 3
  class L,PS,PL,PD,AS,SOCIAL,LOGIN,REG,REC,NEW,PANEL,PERF,EP,EDIT,ML,SEL,UL,UG design
  class H,AL,AD,D,COR,EXP,GRV,MFA idea
  class T,TP,C,CP,GI,CFG,UD,DEN,VIS,ST,PR,MS,ENC,PED,RV unknown
  class PDF,INV,OUT,XLS action
  class RS social
  class WA whatsapp
```

**Leyenda:** azul = Diseño; amarillo = En idea o propuesta futura; gris = Sin estado confirmado; rosa = Redes sociales; verde = WhatsApp; contorno discontinuo = acción sin ficha de pantalla propia. Las conexiones punteadas indican navegación propuesta, histórica o pendiente de confirmación, o condiciones especiales de acceso; no establecen rutas técnicas ni orden de implementación. El acceso a los módulos administrativos depende de los permisos del usuario.

**Alcance:** se conservan las funcionalidades históricas sin estado confirmado como referencias, no como requisitos definitivos de implementación. El detalle de usuario no implica necesariamente una pantalla adicional a Crear / Editar Usuario. La selección de recursos, los modales de Media Library, el registro de lotes y otras acciones internas se desarrollan en los diagramas específicos correspondientes. Los estados de las fichas de pantalla prevalecen sobre cualquier diferencia futura en los diagramas.

[https://excalidraw.com/](https://excalidraw.com/)

---

## Permisos

| Funcionalidad | Usuario común | Editor | Tesorero | Administrador |
| --- | --- | --- | --- | --- |
| Ver Landing | ✅ | ✅ | ✅ | ✅ |
| Ver Publicaciones | ✅ | ✅ | ✅ | ✅ |
| Crear publicaciones | ❌ | ✅ | ❌ | ❌ |
| Editar publicaciones | ❌ | ✅ | ❌ | ❌ |
| Gestionar imágenes | ❌ | ✅ | ❌ | ❌ |
| Gestionar tienda | ❌ | ❌ | ✅ | ❌ |
| Gestionar stock | ❌ | ❌ | ✅ | ❌ |
| Ver pedidos | ❌ | ❌ | ✅ | ❌ |
| Administrar usuarios | ❌ | ❌ | ❌ | ✅ |

### Reglas de roles y permisos

- Una cuenta de usuario podrá tener más de un rol simultáneamente. Los permisos serán acumulativos: el usuario podrá acceder a todos los módulos habilitados por sus roles.
- El rol Administrador autoriza la gestión de usuarios y roles, pero no concede automáticamente los permisos de Editor o Tesorero.
- Un Administrador podrá asignarse a sí mismo los roles adicionales de Editor o Tesorero desde Gestión de Usuarios si necesita realizar las operaciones correspondientes.
- La matriz representa los permisos de cada rol por separado. Los permisos efectivos de una cuenta se obtienen de la combinación de sus roles.
- Los permisos deberán verificarse también al ejecutar operaciones protegidas, no únicamente al mostrar u ocultar las herramientas en la interfaz.

### Regla de continuidad administrativa

El sistema deberá garantizar que siempre exista al menos una cuenta activa y habilitada para acceder con el rol Administrador.

Un administrador no podrá retirarse a sí mismo el rol Administrador ni desactivar su propia cuenta mientras posea dicho rol. La retirada del rol Administrador deberá ser realizada por otro administrador activo, siempre que se respete la regla de continuidad administrativa.

Si un administrador desea dejar de ejercer esa función, deberá asignar el rol Administrador a otro usuario, comprobar que su cuenta esté activa y solicitarle que retire el rol Administrador de su cuenta. No será necesario crear una herramienta específica de transferencia: se utilizarán las funcionalidades existentes de Gestión de Usuarios.

Se deberá impedir cualquier operación que deje al sistema sin administradores activos, incluida la retirada del rol, la desactivación de la última cuenta administradora o su eliminación si esta funcionalidad se incorpora. Una invitación pendiente o vencida no sustituye a un administrador activo. Para realizar el cambio deberá habilitarse previamente otra cuenta administradora.

Esta regla deberá aplicarse a todas las operaciones de gestión de usuarios y roles, incluso ante modificaciones simultáneas. El sistema deberá contar con un procedimiento de habilitación inicial del primer administrador; su implementación técnica se definirá según la arquitectura vigente.

---

## Arquitectura de Contenido

Esta sección establece principios generales para organizar y mantener el contenido de IAM FACEA. **No define una arquitectura técnica obligatoria ni exige utilizar un lenguaje, framework, base de datos o mecanismo específico.**

**Independencia entre contenido y presentación:** Se procurará que los textos, imágenes, galerías, horarios, responsables, documentos, enlaces, publicaciones y demás contenidos institucionales puedan actualizarse sin tener que rediseñar las pantallas que los muestran.

**Reutilización y evolución:** El contenido y los recursos multimedia deberían poder compartirse entre secciones cuando resulte conveniente, evitando duplicaciones innecesarias. Se buscará facilitar una evolución gradual desde contenidos inicialmente estáticos hacia contenidos administrables, sin perder la coherencia visual del sitio.

**Consistencia con los diseños:** La forma de presentar la información deberá respetar los diseños HTML de referencia y aprovechar, cuando resulte adecuado, los elementos existentes del proyecto.

**Alcance:** Estos principios aplican a la Landing Page, Publicaciones, Histórico, Actividades y Departamentos, Donaciones, Tienda y demás secciones presentes o futuras.

**Decisiones de implementación:** El origen de los datos, las tecnologías, los servicios y la estructura del código se definirán durante la implementación, de acuerdo con las necesidades y la arquitectura vigente.

### Identidad visual y colores institucionales — referencia de diseño vigente

La identidad visual de IAM FACEA, incluyendo la paleta de colores, las tipografías, los estilos gráficos, los elementos de marca y demás criterios visuales, se establece en los diseños de Stitch, los archivos HTML de referencia y las implementaciones vigentes del proyecto.

Los colores, tipografías, imágenes y ejemplos visuales mencionados o incluidos en el Screen Map tienen carácter orientativo o histórico y no constituyen una especificación definitiva de identidad visual. No deberán utilizarse como referencia para sustituir los criterios visuales establecidos en los diseños vigentes. Los colores de los encabezados y diagramas de este documento tienen una finalidad exclusivamente organizativa.

Para implementar nuevas pantallas o modificar las existentes, se deberá tomar como referencia la identidad visual establecida en Stitch, sus diseños HTML y los estilos ya implementados, procurando mantener la coherencia del conjunto.

## Design System básico

Este apartado describe elementos de interfaz y sus funciones de manera orientativa. Sus ejemplos e imágenes no establecen la paleta de colores, las tipografías ni la identidad de marca definitiva; para esos aspectos deberán consultarse los diseños vigentes de Stitch, los HTML de referencia y las implementaciones del proyecto.

### 1. Navbar (Barra de navegación)

Permanecerá fija en la parte superior (*sticky*) durante el desplazamiento de la página, permitiendo acceder rápidamente a las distintas secciones de la Landing Page mediante un desplazamiento suave (*smooth scroll*).

Contiene:

- Logo IAM FACEA (retorna al inicio de la Landing Page).
- Enlaces de navegación:
    - Inicio
    - Nosotros
    - Histórico
    - Publicaciones
    - Actividades
- Botón destacado **Donar**, que dirige a la sección de Donaciones de la Landing Page.
- Menú hamburguesa (*responsive*), donde se ubicarán las acciones secundarias como **Iniciar sesión**, redes sociales y medios de contacto. Cuando un usuario haya iniciado sesión, este menú mostrará las opciones correspondientes a su rol (Mi Perfil, Panel y Cerrar sesión).

#### 1.1. Navbar principal

La **Navbar principal** será utilizada exclusivamente en la **Landing Page**. Su objetivo es facilitar la navegación entre las distintas secciones del sitio mediante *scroll* suave. Estará compuesta por el logo institucional, los enlaces de navegación (Inicio, Nosotros, Histórico, Publicaciones y Actividades), el botón destacado **Donar** y un menú hamburguesa con las acciones secundarias (inicio de sesión, redes sociales y contacto). Permanecerá fija en la parte superior (*sticky*) durante el desplazamiento de la página.

#### 1.2. Navbar secundaria

La **Navbar secundaria** será utilizada en todas las demás pantallas del sitio (Publicaciones, Histórico, Actividades, Donaciones, detalle de publicaciones, etc.). Tendrá una estructura simple y uniforme compuesta por tres elementos: **botón "Volver"** alineado a la izquierda, **título de la pantalla** centrado y **logo de IAM FACEA** alineado a la derecha. El botón **Volver** permitirá regresar a la pantalla anterior, mientras que el logo redirigirá siempre a la Landing Page. Su diseño será minimalista, manteniendo una altura reducida y una apariencia consistente en todas las subpáginas del sistema.

← Volver            Título            Logo

### 2. Footer (Pie de página)

El **Footer** será una sección reutilizable ubicada al final de todas las páginas públicas del sitio. Su objetivo es centralizar la información institucional, enlaces de navegación, medios de contacto e información legal.

**2.1 Información institucional**

- IAM FACEA
- Instituto Misionero Facultad de Ciencias Económicas y Administración
- Universidad Adventista del Plata

**2.2 Navegación rápida**

- Inicio
- Publicaciones
- Actividades
- Histórico
- Donaciones
- Tienda

**2.3 Contacto**

- Email
- WhatsApp
- Instagram
- YouTube

**2.4 Información legal**

- Política de privacidad
- Términos y condiciones
- Uso de imágenes
- Derechos de autor

    **Copyright**

    ```
    © 2026 IAM FACEA.
    Todos los derechos reservados.
    ```


### 3. Encabezado de página (Page Header)

Componente reutilizable utilizado como introducción en las pantallas principales del sitio. Estará compuesto por un título y una breve descripción que contextualice el contenido que el usuario visualizará a continuación.

Ejemplos:

```
Publicaciones

Conocé las últimas actividades y novedades de IAM FACEA.
```

```
Donaciones

Conocé cómo colaborar con nuestra misión.
```

### 4. Hero

Sección principal de la Landing Page encargada de presentar la identidad visual de IAM FACEA. Estará compuesta por un banner institucional, una imagen representativa y un breve mensaje introductorio. Su objetivo será generar una primera impresión clara de la organización y dirigir al usuario hacia el contenido principal del sitio.

# 01. Pantallas Usuario Común (UC)

## Flujo entre pantallas

### Flujo de pantallas — Usuario común (Mermaid)

```mermaid
flowchart TD
  L["Landing Page · Diseño"]
  HERO["Hero · sección de Landing"]
  H["Histórico · En idea"]
  PS["Publicaciones (sección Landing Page) · Diseño"]
  PL["Listado de Publicaciones · Diseño"]
  PD["Detalle de Publicación · Diseño"]
  AS["Actividades y Departamentos (sección Landing Page) · Diseño"]
  AL["Listado de Actividades y Departamentos · En idea"]
  AD["Detalle de Actividad o Departamento (modal) · En idea"]
  D["Donaciones · En idea"]
  SOCIAL["Redes Sociales (sección Landing Page) · Diseño"]
  T["Tienda · Sin estado confirmado"]
  TP["Producto específico · Sin estado confirmado"]
  C["Carrito · Sin estado confirmado"]
  CP["Confirmar pedido · Sin estado confirmado"]
  RS["Redes sociales · Instagram y YouTube · Servicio externo"]
  WA["WhatsApp · Servicio externo"]
  PDF["Descarga del Estatuto Oficial en PDF"]
  EXP["Experiencias de alumnos · En idea"]
  LOGIN["Login · Diseño · sección usuarios autenticados"]
  L --- HERO
  L --> H
  L --> PS
  PS -->|Ver más| PL
  PS --> PD
  PL --> PD
  PD --> PL
  L --> AS
  AS -->|Ver más| AL
  AS -.->|Acceso directo en gráfico histórico; por confirmar| AD
  AL --> AD
  AD -->|Cerrar modal| AL
  AD -->|Anterior o siguiente| AD
  L --> D
  H --> D
  D -->|Contacto y colaboración| WA
  D --> PDF
  L --> T
  T --> TP
  T --> C
  TP --> C
  C --> CP
  CP --> WA
  L --> SOCIAL
  SOCIAL -->|Perfil o publicación específica| RS
  L -->|Otros enlaces sociales| RS
  L --> LOGIN
  L -.->|Ubicación por definir| EXP
  classDef design fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef unknown fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef social fill:#fce7f3,stroke:#db2777,color:#831843
  classDef whatsapp fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef action fill:#ffffff,stroke:#64748b,color:#334155,stroke-dasharray: 4 3
  class L,PS,PL,PD,AS,SOCIAL,LOGIN design
  class H,AL,AD,D,EXP idea
  class T,TP,C,CP unknown
  class HERO,PDF action
  class RS social
  class WA whatsapp
```

**Criterio de lectura:** azul = Diseño; amarillo = En idea o propuesta futura; gris = Sin estado confirmado; contorno discontinuo = acción, condición o referencia funcional, no pantalla con estado propio. Las fichas actuales prevalecen sobre los estados históricos de la imagen.

El gráfico histórico incluye acceso directo al detalle de actividad desde Landing; la ficha 4.3 define el modal desde el listado completo. Se conserva la conexión histórica como pendiente de confirmación. Como señala la imagen, la Navbar permite volver a la Landing Page o a otras secciones sin representar todas esas conexiones. Tienda incluye productos disponibles y acceso al carrito; Donaciones incluye contacto y descarga de documentación oficial.

---

## 1. Landing Page

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/01_Usuario_Comun_UC/1_Landing_Page.html`

- **Estado**:
    - 🎨 **Diseño**
- **Objetivo**: Centralizar el acceso a las principales secciones de IAM FACEA, ofreciendo una visión general de la organización y destacando los contenidos más relevantes para facilitar la navegación del usuario.
- **Usuario**: **Usuario común**
- **Información mostrada**: Se presentan resúmenes de las principales secciones del sitio, incluyendo información institucional, novedades, actividades, histórico, organización y acceso a donaciones.
- **Acciones disponibles**: El usuario puede navegar entre las distintas secciones de la Landing Page, acceder al detalle de una novedad o actividad específica, visualizar el contenido institucional y dirigirse a las páginas completas mediante la opción **"Ver más"**.
- **Tipo de interacción**:
    - **Contenido estático**: Hero, información institucional (About Us), misión, visión, valores y demás contenido fijo de la organización.
    - **Contenido dinámico**: Novedades, actividades destacadas y cualquier contenido obtenido desde la base de datos a través del *backend*.
- **Navegación**: Es la pantalla principal del sistema. Desde ella se puede acceder a todas las secciones públicas del sitio y a las páginas de detalle correspondientes.
- **Observaciones**: La Landing Page constituye el punto de entrada principal del sistema y prioriza la visualización de las secciones más relevantes de IAM FACEA, manteniendo una navegación simple e intuitiva.

### Organización de la interfaz

#### Contenedores (Sections)

.

Con el objetivo de mantener una estructura clara y modular, la interfaz se desarrollará mediante **contenedores**, donde cada uno representará una sección funcional de la página. Cada contenedor agrupará uno o varios componentes relacionados, permitiendo separar visual y lógicamente el contenido.

En la Landing Page, por ejemplo, cada una de las siguientes áreas corresponde a un contenedor independiente:

- Hero.
- Nosotros.
- Publicaciones.
- Histórico.
- Actividades.
- Donaciones.
- Footer.

Cada contenedor podrá diferenciarse mediante cambios sutiles de color, espaciado o distribución del contenido, facilitando la navegación del usuario y mejorando la organización visual de la página.

La Landing Page se desarrollará en React, tomando como referencia principal el diseño HTML existente.

Se procurará organizar la interfaz en componentes reutilizables, manteniendo una separación lógica entre sus distintas secciones. Antes de crear componentes nuevos, se revisarán los ya implementados para favorecer su reutilización y mantener la consistencia visual.

La división concreta en componentes se definirá según las necesidades de desarrollo, evitando fragmentaciones innecesarias y priorizando la fidelidad al diseño de referencia.

#### Componentes

Dentro de cada contenedor existirán componentes reutilizables encargados de representar la información específica de cada sección. Estos componentes compartirán una estructura visual común y podrán reutilizarse en distintas partes de la aplicación.

Algunos ejemplos son:

- Navbar.
- Footer.
- Cards.
- Botones.
- Modales.
- Formularios.
- Encabezados de sección.

Esta separación entre **contenedores** y **componentes** permitirá desarrollar la interfaz de manera modular, facilitando tanto el mantenimiento como la escalabilidad del proyecto.

## 2. Histórico (U.P.)

- **Objetivo**: Presentar la historia de IAM FACEA, mostrando el origen de la institución, su evolución a lo largo del tiempo y el impacto de sus actividades misioneras mediante contenido textual y material fotográfico.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se expone la historia institucional de IAM FACEA desde su creación hasta la actualidad, acompañada por imágenes representativas de las distintas etapas y actividades realizadas.
    - **Referencia al Estatuto Oficial**: Historia, origen y fundamentos institucionales de IAM FACEA.
- **Acciones disponibles**: Sección de carácter informativo. El usuario podrá recorrer el contenido mediante desplazamiento vertical y, al finalizar la sección, acceder a un botón de **Donar** o regresar al menú principal.
- **Tipo de interacción**:
    - **Contenido estático**: Historia institucional, textos y cronología de la organización.
    - **Contenido dinámico**: Galería de imágenes administrada desde la **Media Library**, permitiendo actualizar periódicamente las fotografías mostradas sin modificar el contenido textual.
- **Navegación**: Se accede desde la Landing Page y el recorrido se realiza mediante desplazamiento vertical. Desde el final de la sección el usuario podrá regresar al menú principal o dirigirse a la sección de donaciones.
- **Estado**:
    - 💡 **En idea**
- **Observaciones**: La experiencia de navegación buscará transmitir la evolución de la institución mediante transiciones suaves y animaciones discretas, priorizando la lectura y el contenido visual. Las imágenes serán administradas dinámicamente por el editor desde la **Media Library**, permitiendo renovar periódicamente el material fotográfico y mantener la sección actualizada sin alterar la narrativa histórica.

---

## 3. Publicaciones

Las **Publicaciones** constituyen el canal oficial de comunicación de IAM FACEA. Su finalidad es mantener informada a la comunidad sobre las actividades realizadas, anunciar próximos eventos y difundir cualquier información institucional relevante. Esta sección busca demostrar el trabajo constante de la organización, reflejando una institución activa y en permanente crecimiento, al mismo tiempo que invita a estudiantes, colaboradores y visitantes a participar de las distintas iniciativas desarrolladas por IAM FACEA.

**Objetivos principales:**

- **Informar:** comunicar avisos, cambios, anuncios y cualquier información relevante para la comunidad.
- **Invitar a participar:** difundir actividades futuras, convocatorias e inscripciones.
- **Mostrar el impacto:** documentar las actividades realizadas y evidenciar el trabajo de la institución.

**Modelo de funcionamiento:**

- Cada **Publicación** representa una comunicación institucional independiente.
- Una misma actividad puede generar múltiples publicaciones durante su ciclo de vida (convocatoria, recordatorio, resultados, galería de imágenes, etc.).
- Las publicaciones podrán permanecer visibles de forma indefinida o configurarse con una fecha de expiración, pasando automáticamente al estado **Privado** cuando dicha fecha sea alcanzada.

**Contenido permitido:**

- Eventos y actividades.
- Avisos institucionales.
- Noticias (subtipo de publicación).
- Nuevos proyectos.
- Resultados de actividades.
- Recursos externos (Google Forms, documentos, enlaces, etc.).
- Galerías de imágenes y contenido multimedia.

**Organización:**

- Cada publicación pertenecerá a una categoría definida por el editor.
- Las categorías podrán ampliarse según las necesidades de la institución.
- La prioridad de visualización podrá depender de la categoría asignada, permitiendo destacar determinados tipos de publicaciones.

**Observaciones:**

- Las publicaciones serán administradas exclusivamente por el rol **Editor**.
- El editor dispondrá de una herramienta flexible para crear contenido, incorporando texto, múltiples imágenes, archivos y enlaces externos.
- La página principal mostrará prioritariamente las publicaciones más recientes, mientras que las publicaciones antiguas permanecerán accesibles como parte del historial institucional, salvo aquellas configuradas para pasar automáticamente al estado **Privado**.

#### Ideas de implementación futura

Con el objetivo de ampliar las posibilidades de comunicación de IAM FACEA, se plantea incorporar funcionalidades adicionales que conviertan a las publicaciones en un canal de difusión más completo e interactivo.

**Recursos adjuntos**

Cada publicación podrá incorporar recursos complementarios según la necesidad del editor, tales como:

- Archivos PDF.
- Documentos descargables.
- Enlaces externos.
- Formularios de inscripción (Google Forms u otras plataformas).
- Botones de acción personalizados.

Esto permitirá centralizar toda la información relacionada con una actividad en una única publicación, evitando que el usuario deba buscar información en distintos medios.

**Compartir publicaciones**

Cada publicación dispondrá de un enlace único (URL) que podrá compartirse fácilmente a través de redes sociales, aplicaciones de mensajería o cualquier otro medio digital.

De esta manera, al difundir una actividad desde Instagram, WhatsApp o Facebook, el enlace dirigirá al usuario primero a la publicación dentro del sitio web de IAM FACEA, donde encontrará información más completa sobre la actividad antes de acceder, por ejemplo, al formulario de inscripción.

Este enfoque busca que la página web se convierta en el principal canal de información institucional, incrementando el flujo de visitantes y fomentando que los usuarios conozcan otras secciones y actividades de IAM FACEA.

**Experiencia para el editor**

Todas estas funcionalidades deberán integrarse dentro del editor de publicaciones mediante una interfaz sencilla e intuitiva, permitiendo agregar o modificar enlaces, archivos y botones de acción sin necesidad de conocimientos técnicos, manteniendo la flexibilidad del sistema y simplificando la gestión del contenido institucional.

### 3.1. Publicaciones (sección Landing Page)

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/01_Usuario_Comun_UC/1_Landing_Page.html`

- **Objetivo**: Presentar una vista previa de las publicaciones más recientes de IAM FACEA, permitiendo al usuario conocer rápidamente las últimas novedades y acceder al canal completo de publicaciones.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se muestran las publicaciones más recientes priorizadas según su fecha y categoría. Cada publicación presenta la información necesaria para captar el interés del usuario (imagen, categoría, fecha, título y una breve descripción).
    - **Referencia al Estatuto Oficial**: Información relacionada con actividades, eventos, proyectos y comunicaciones institucionales desarrolladas por IAM FACEA.
- **Acciones disponibles**:
    - Visualizar las publicaciones más recientes.
    - Acceder al detalle de una publicación específica.
    - Acceder a la página **"Todas las publicaciones"** mediante el botón **"Ver más"**.
- **Tipo de interacción**:
    - **Contenido estático**: Título de la sección, botón **"Ver más"** y estructura visual del carrusel.
    - **Contenido dinámico**: Publicaciones obtenidas desde la base de datos, ordenadas según los criterios definidos por el sistema.
- **Navegación**: Se accede desde la Landing Page como una de sus secciones principales. Desde esta sección el usuario podrá navegar hacia el detalle de una publicación o dirigirse a la pantalla de **Todas las publicaciones**.
- **Estado**:
    - 🎨 **Diseño**
- **Observaciones**: Esta sección no tiene como objetivo mostrar el historial completo de publicaciones, sino destacar únicamente el contenido más reciente y relevante. Su propósito es mantener la Landing Page dinámica, incentivar la exploración del sitio y ofrecer un acceso rápido al canal oficial de publicaciones de IAM FACEA. El historial completo se encontrará disponible en la pantalla **"Todas las publicaciones"**.

### 3.2. Listado de Publicaciones

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/01_Usuario_Comun_UC/3_Publicaciones/3.2_Listado_de_Publicaciones.html`

- **Objetivo**: Permitir al usuario explorar el historial completo de publicaciones de IAM FACEA, facilitando la búsqueda y organización del contenido mediante filtros y criterios de ordenamiento.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se muestran todas las publicaciones disponibles de forma cronológica, permitiendo al usuario filtrarlas por categoría u ordenarlas por fecha. Cada publicación mostrará una vista previa compuesta por la imagen principal, categoría, fecha, título y una breve descripción.
    - En caso de que una publicación contenga varias imágenes, únicamente se visualizará la imagen principal (primera imagen) como portada.
    - **Referencia al Estatuto Oficial**: Información relacionada con actividades, eventos, proyectos y comunicaciones institucionales desarrolladas por IAM FACEA.
- **Acciones disponibles**:
    - Visualizar el listado completo de publicaciones.
    - Filtrar publicaciones por categoría.
    - Ordenar publicaciones por fecha.
    - Acceder al detalle de una publicación específica.
- **Tipo de interacción**:
    - **Contenido estático**: Encabezado de la página, filtros, controles de ordenamiento y estructura general de la interfaz.
    - **Contenido dinámico**: Listado de publicaciones obtenido desde la base de datos, actualizado según los filtros y criterios de búsqueda seleccionados por el usuario.
- **Navegación**: Se accede desde la sección **Publicaciones** de la Landing Page mediante el botón **"Ver más"**. Desde esta pantalla el usuario podrá acceder al detalle de cualquier publicación seleccionada.
- **Estado**:
    - 🎨 **Diseño**
- **Observaciones**: Esta pantalla representa el archivo público de publicaciones de IAM FACEA. Su objetivo es facilitar la consulta de todo el contenido institucional publicado, manteniendo una organización clara y escalable a medida que aumente la cantidad de publicaciones. El diseño deberá priorizar la simplicidad de navegación y ofrecer herramientas de filtrado que permitan encontrar rápidamente el contenido de interés.

### 3.3. Detalle de Publicación

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/01_Usuario_Comun_UC/3_Publicaciones/3.3_Detalle_de_Publicacion.html`

- **Objetivo**: Permitir al usuario visualizar el contenido completo de una publicación, presentando toda la información relacionada con una actividad, aviso o comunicación institucional de forma organizada y flexible.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se presenta la información completa de una publicación. La estructura base estará compuesta por una imagen principal (o el logo institucional en caso de no existir una imagen), título, categoría, fecha y contenido principal. A partir de esta estructura, la publicación podrá incorporar distintos bloques de contenido que amplíen la información según las necesidades del editor.
    - **Referencia al Estatuto Oficial**: Información relacionada con actividades, proyectos, eventos y comunicaciones institucionales de IAM FACEA.
- **Acciones disponibles**:
    - Leer el contenido completo de la publicación.
    - Visualizar galerías de imágenes.
    - Descargar documentos adjuntos.
    - Acceder a enlaces externos (Google Forms, sitios web, etc.).
    - Compartir la publicación mediante un botón o icono de compartir, permitiendo copiar su enlace público y difundirlo a través de otras aplicaciones.
    - Navegar hacia otras publicaciones relacionadas o regresar al listado de publicaciones.
- **Tipo de interacción**:
    - **Contenido estático**: Estructura general de la página, encabezado y diseño de los bloques de contenido.
    - **Contenido dinámico**: Información de la publicación, bloques de contenido, imágenes, documentos, enlaces y demás recursos obtenidos desde la base de datos.
- **Navegación**: Se accede desde la sección **Publicaciones** de la Landing Page o desde la pantalla **Todas las publicaciones**. Desde esta pantalla el usuario podrá regresar al listado de publicaciones o acceder a enlaces externos incorporados dentro de la publicación.
- **Estado**:
    - 🎨 **Diseño**
- **Observaciones**:

    La pantalla estará compuesta por una **estructura base** y un conjunto de **bloques de contenido** configurables por el editor.

    **Estructura base:**

    - Imagen principal (o logo institucional como imagen por defecto).
    - Título de la publicación.
    - Categoría.
    - Fecha de publicación.
    - Contenido principal.

    **Bloques de contenido disponibles:**

    - Texto enriquecido.
    - Imagen individual.
    - Galería de imágenes.
    - Documento adjunto (PDF u otros formatos).
    - Botón de acción con enlace externo (Google Forms, páginas oficiales, etc.).

**Compartir publicaciones y permanencia de enlaces**

Cada publicación deberá disponer de un enlace público, único y estable que permita acceder directamente a su contenido sin necesidad de autenticación.

La pantalla incluirá un icono de compartir que permita obtener y compartir dicho enlace.

Se procurará que el enlace compartido coincida con la URL visible en el navegador, aunque podrá utilizarse una URL alternativa si existen motivos técnicos que lo justifiquen.

Los enlaces deberán mantener una estructura coherente y permanecer válidos aunque se modifique el título, la categoría o el contenido de la publicación.

En caso de que sea necesario modificar una URL, se procurará mantener el acceso mediante los enlaces compartidos anteriormente.

La estructura técnica de las URLs se definirá durante la implementación.

#### Arquitectura de las publicaciones

Con el objetivo de construir un sistema de publicaciones flexible y escalable, cada publicación estará compuesta por una **estructura base** y un conjunto de **bloques de contenido** opcionales.

La **estructura base** corresponde a la información mínima necesaria para identificar una publicación y mostrarla dentro de los listados del sitio web. Esta estará compuesta por la imagen principal, título, categoría, fecha y una breve descripción. Gracias a esta información será posible visualizar las publicaciones tanto en la Landing Page como en la pantalla de **Todas las publicaciones**, manteniendo una presentación uniforme e independiente del contenido específico de cada una.

Una vez que el usuario acceda al detalle de una publicación, se visualizarán los **bloques de contenido**, los cuales permitirán ampliar la información de forma organizada. Esta arquitectura toma como referencia el funcionamiento de herramientas como **Notion**, donde una página se construye mediante la combinación de distintos bloques independientes, en lugar de depender de una estructura rígida y fija.

Cada bloque representará un tipo de contenido específico y podrá incorporarse tantas veces como sea necesario dentro de una misma publicación. De esta manera, el editor podrá construir publicaciones sencillas o muy completas utilizando siempre la misma herramienta.

Inicialmente se contempla la implementación de los siguientes bloques de contenido:

- Texto enriquecido.
- Imagen individual.
- Galería de imágenes.
- Documento adjunto (PDF u otros formatos).
- Botón de acción con enlace externo (por ejemplo, formularios de inscripción, páginas oficiales o recursos complementarios).

Esta arquitectura permitirá que una publicación pueda adaptarse a diferentes necesidades sin modificar su estructura principal. Por ejemplo, una convocatoria podrá incluir un botón de inscripción hacia un Google Forms, mientras que una publicación posterior sobre esa misma actividad podrá incorporar una galería de fotografías y un documento con los resultados obtenidos.

Desde la perspectiva del editor, la creación de contenido se realizará mediante una interfaz simple e intuitiva. En lugar de completar numerosos campos predefinidos, el editor irá agregando los bloques de contenido que considere necesarios para cada publicación, organizándolos en el orden deseado. Esto permitirá mantener una experiencia de edición sencilla y, al mismo tiempo, otorgará una gran flexibilidad para adaptar cada publicación a distintos escenarios de comunicación.

**Ventajas de esta arquitectura:**

- Mantiene una estructura uniforme para todas las publicaciones.
- Evita modificar el modelo de datos cada vez que se desea incorporar un nuevo tipo de contenido.
- Facilita la reutilización y el mantenimiento del sistema.
- Permite que cada publicación tenga el nivel de detalle necesario sin imponer una estructura fija.
- Hace posible incorporar nuevos bloques de contenido en el futuro (como videos, mapas, encuestas o contenido embebido) sin afectar las publicaciones ya existentes, garantizando la escalabilidad del sistema a largo plazo.

Por ejemplo:

- 📝 **Texto** → ancho de lectura (70–80 caracteres por línea).
- 🖼️ **Imagen** → ocupa casi todo el ancho.
- 🖼️🖼️🖼️ **Galería** → grilla o carrusel elegante.
- 📄 **Documento** → card con icono, nombre y botón de descarga.
- 🔗 **Botón de acción** → centrado y destacado.
- 🎥 *(futuro)* **Video** → bloque embebido.

---

## 4. Actividades y Departamentos

Las **Actividades y Departamentos** representan las áreas permanentes de trabajo de IAM FACEA. Su finalidad es dar a conocer las distintas actividades que la institución desarrolla de forma frecuente, así como los departamentos que forman parte de su organización, permitiendo que cualquier visitante comprenda cómo funciona la institución y cuáles son sus principales espacios de participación.

A diferencia de la sección de **Publicaciones**, cuyo contenido responde a acontecimientos puntuales y comunicaciones de actualidad, esta sección presenta información de carácter institucional y relativamente estable en el tiempo. Su objetivo no es anunciar eventos específicos, sino explicar qué hace cada actividad o departamento, cuál es su propósito dentro de IAM FACEA y cómo contribuye a la misión de la institución.

Inicialmente, el contenido de esta sección será **estático**, ya que las actividades y departamentos suelen modificarse con muy poca frecuencia. Esta decisión permitirá simplificar el desarrollo inicial del sistema, manteniendo una estructura clara y fácil de administrar. En futuras versiones podrá evaluarse la incorporación de herramientas para que el Editor gestione este contenido dinámicamente desde el panel administrativo.

Cada actividad o departamento dispondrá de una página propia donde podrá presentarse información como su descripción, objetivos, imágenes representativas, responsables, horarios de funcionamiento (cuando corresponda) y cualquier otra información institucional que contribuya a comprender su funcionamiento. La cantidad y el tipo de información no deberán ser rígidos, permitiendo que cada actividad o departamento adapte su contenido según sus características y necesidades.

**Contenido que podrá mostrarse:**

- Nombre de la actividad o departamento.
- Descripción institucional.
- Objetivos principales.
- Imágenes representativas.
- Responsables o integrantes (cuando corresponda).
- Horarios o frecuencia de realización.
- Información adicional relevante para la comunidad.

Esta sección tomará como referencia la información contenida en el apartado de **Actividades y Departamentos** del **Documento Oficial de IAM FACEA**, garantizando que el contenido publicado refleje la estructura organizacional y el funcionamiento institucional definidos por la organización.

**Observaciones:** Esta sección busca responder a la pregunta **"¿Qué hace IAM FACEA?"**, presentando de forma clara las actividades permanentes y los departamentos que conforman la institución. Las comunicaciones temporales, convocatorias, resultados de eventos y avisos relacionados con estas actividades continuarán gestionándose exclusivamente a través de la sección de **Publicaciones**, evitando duplicar información y manteniendo una separación clara entre el contenido institucional permanente y las comunicaciones de actualidad.

Al seleccionar una tarjeta de una actividad o departamento, **no se navegará hacia una nueva pantalla**. En su lugar, se abrirá un **modal** centrado sobre la página actual, permitiendo al usuario consultar la información sin perder el contexto de navegación.

Al abrirse el modal:

- El fondo de la página se oscurecerá mediante un **overlay** (backdrop).
- Se bloqueará la interacción con el contenido ubicado detrás del modal.
- El modal podrá cerrarse presionando el botón **Cerrar/Volver (X o ←)** o haciendo clic sobre el área oscurecida del fondo.
- Se aplicará una animación suave tanto en la apertura como en el cierre del modal para mejorar la experiencia de usuario.

El contenido del modal estará diseñado para visualizarse completamente en la mayoría de los dispositivos. Sin embargo, si la cantidad de información supera el espacio disponible (especialmente en dispositivos móviles o pantallas de menor tamaño), **el modal incorporará un scroll interno**, permitiendo recorrer únicamente su contenido mientras el fondo permanece fijo.

Esta solución permite mantener una navegación rápida e intuitiva, evitando cambiar de pantalla para consultar información institucional y facilitando el regreso inmediato al listado de actividades y departamentos.

### 4.1. Actividades y Departamentos (sección Landing Page)

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/01_Usuario_Comun_UC/1_Landing_Page.html`

- **Objetivo**: Presentar una vista previa de las principales actividades y departamentos de IAM FACEA, permitiendo que el usuario conozca rápidamente las distintas áreas de trabajo de la institución y acceda a información más detallada.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se mostrarán únicamente algunas actividades y departamentos destacados mediante tarjetas informativas. Cada tarjeta presentará una imagen representativa, el nombre de la actividad o departamento y una breve descripción institucional.
    - **Referencia al Estatuto Oficial**: Sección **Actividades y Departamentos** del Documento Oficial de IAM FACEA.
- **Acciones disponibles**:
    - Visualizar las actividades y departamentos destacados.
    - Desplazarse horizontalmente entre las tarjetas mediante controles laterales.
    - Acceder a la pantalla **"Actividades y Departamentos"** mediante el botón **"Ver más"**.
- **Tipo de interacción**:
    - **Contenido estático**: Estructura visual de la sección, título, botón **"Ver más"**, navegación del carrusel y diseño de las tarjetas.
    - **Contenido dinámico**: La información de las tarjetas podrá mantenerse inicialmente de forma estática, procurando que pueda actualizarse o administrarse dinámicamente en futuras versiones sin rediseñar la sección.
- **Navegación**: Se accede desde la Landing Page como una de sus secciones principales. Desde esta sección el usuario podrá desplazarse entre las distintas tarjetas o acceder a la pantalla **"Actividades y Departamentos"** para consultar el listado completo.
- **Estado**:
    - 🎨 **Diseño**
- **Observaciones**:

    Esta sección actuará como una **vista previa** de las actividades y departamentos permanentes de IAM FACEA, evitando saturar la Landing Page con toda la información institucional. Se mostrará únicamente una selección representativa de tarjetas, manteniendo el resto del contenido disponible en la pantalla **"Actividades y Departamentos"**.

    Las tarjetas estarán organizadas dentro de un **carrusel horizontal**, permitiendo desplazarse mediante flechas laterales con animaciones suaves para ofrecer una navegación más dinámica y agradable.

    Cada tarjeta representará una actividad o departamento y reutilizará el mismo componente visual, favoreciendo la consistencia del diseño y la reutilización de componentes durante el desarrollo.

    Aunque esta sección podrá comenzar con contenido estático, se procurará que la información institucional pueda actualizarse y administrarse dinámicamente en futuras versiones sin necesidad de rediseñar la interfaz.


### 4.2. Listado de Actividades y Departamentos

- **Objetivo**: Permitir al usuario conocer todas las actividades y departamentos que conforman IAM FACEA, presentando una visión general de las distintas áreas de trabajo de la institución y facilitando el acceso a su información institucional.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se mostrará el listado completo de actividades y departamentos mediante tarjetas informativas. Cada tarjeta incluirá una imagen representativa, el nombre de la actividad o departamento y una breve descripción que permita comprender rápidamente su función dentro de la institución.
    - **Referencia al Estatuto Oficial**: Sección **Actividades y Departamentos** del Documento Oficial de IAM FACEA.
- **Acciones disponibles**:
    - Visualizar todas las actividades y departamentos.
    - Desplazarse horizontalmente entre las tarjetas mediante controles laterales.
    - Seleccionar una tarjeta para visualizar su información completa en un modal.
- **Tipo de interacción**:
    - **Contenido estático**: Diseño general de la página, estructura del carrusel, botones de navegación y comportamiento del modal.
    - **Contenido dinámico**: El listado podrá comenzar con contenido estático, pero deberá contemplar futuras actualizaciones de actividades y departamentos sin modificar su presentación visual.
- **Navegación**: Se accede desde la sección **Actividades y Departamentos** de la Landing Page mediante el botón **"Ver más"**. Desde esta pantalla el usuario podrá abrir el detalle de cualquier actividad o departamento sin abandonar la página.
- **Estado**:
    - 💡 **En idea**
- **Observaciones**:

    Esta pantalla representa el **catálogo institucional** de actividades y departamentos de IAM FACEA. A diferencia de la sección de **Publicaciones**, su contenido corresponde a información permanente y de carácter institucional, por lo que no requiere sistemas de búsqueda, filtros ni ordenamientos complejos.

    Las actividades y departamentos serán representados mediante **tarjetas** organizadas en un carrusel horizontal, permitiendo al usuario desplazarse entre ellas mediante flechas laterales con animaciones suaves. El objetivo es ofrecer una navegación dinámica sin sobrecargar la interfaz con múltiples elementos visibles simultáneamente.

    Al seleccionar una tarjeta, la información detallada se mostrará mediante un **modal** centrado sobre la pantalla, evitando navegar hacia una nueva página y permitiendo mantener el contexto de exploración. Durante la apertura del modal se aplicará un **overlay** que oscurecerá el contenido de fondo e impedirá su interacción hasta que el modal sea cerrado. Si la información supera el espacio disponible, especialmente en dispositivos móviles, el modal incorporará un **scroll interno**, permitiendo recorrer únicamente su contenido mientras el fondo permanece fijo.

    El listado podrá comenzar con información estática, procurando facilitar la actualización y administración futura de las actividades y departamentos sin necesidad de modificar su presentación visual.


### 4.3. Detalle de Actividad o Departamento (modal)

- **Objetivo**: Permitir al usuario consultar la información completa de una actividad o departamento sin abandonar la pantalla actual, manteniendo una navegación rápida y fluida mediante un modal superpuesto.
- **Usuario**: **Usuario común**, sin necesidad de autenticación.
- **Información mostrada**: Se presenta toda la información institucional correspondiente a una actividad o departamento seleccionado. Dependiendo de las características de cada uno, podrá incluir una imagen principal, descripción, objetivos, responsables, horarios de funcionamiento, galería de imágenes y cualquier otra información relevante para comprender su funcionamiento.
    - **Referencia al Estatuto Oficial**: Sección **Actividades y Departamentos** del Documento Oficial de IAM FACEA.
- **Acciones disponibles**:
    - Visualizar toda la información institucional.
    - Recorrer las imágenes de la galería (cuando existan).
    - Navegar entre actividades o departamentos sin cerrar el modal.
    - Cerrar el modal para regresar al listado.
- **Tipo de interacción**:
    - **Contenido estático**: Diseño del modal, estructura visual, animaciones de apertura y cierre, botones de navegación y comportamiento del overlay.
    - **Contenido dinámico**: La información y los recursos visuales de cada actividad o departamento podrán actualizarse dinámicamente en futuras versiones, conservando el comportamiento de navegación y consulta del modal.
- **Navegación**: Se accede seleccionando una tarjeta desde la pantalla **Actividades y Departamentos**. El modal se superpone sobre la página actual, evitando cambiar de pantalla y manteniendo el contexto de navegación. Desde el propio modal el usuario podrá desplazarse hacia la actividad o departamento anterior o siguiente, o cerrarlo para regresar al listado.
- **Estado**:
    - 💡 **En idea**
- **Observaciones**:

    Esta pantalla se implementará mediante un **Modal Dialog**, evitando la navegación hacia una página independiente y permitiendo consultar la información institucional sin perder el contexto de la pantalla principal.

    Durante su apertura, la interfaz mostrará un **overlay (backdrop)** que oscurecerá el contenido del fondo e impedirá cualquier interacción hasta que el modal sea cerrado. El usuario podrá cerrarlo utilizando el botón **Cerrar/Volver**, presionando la tecla **Esc** (en escritorio) o haciendo clic sobre el área oscurecida fuera del modal.

    El modal contará con animaciones suaves tanto en su apertura como en su cierre para mantener una experiencia de navegación fluida y consistente con el resto del sitio.

    Si el contenido supera el espacio disponible —especialmente en dispositivos móviles o pantallas de menor tamaño— el modal incorporará un **scroll interno**, permitiendo desplazarse únicamente por su contenido mientras el fondo permanece fijo.

    La información mostrada no seguirá una estructura completamente rígida. Aunque existirá una base común (imagen principal, nombre y descripción), cada actividad o departamento podrá incorporar únicamente los elementos que resulten necesarios, como objetivos, responsables, horarios, galerías de imágenes o información adicional, adaptándose a las características particulares de cada caso.

    El contenido de cada actividad o departamento se mantendrá independiente de su presentación visual, procurando facilitar su actualización y futura administración dinámica sin necesidad de rediseñar la interfaz.


## 5. Donaciones

- **Objetivo:** Informar al usuario sobre la importancia de las donaciones para IAM FACEA, mostrar el destino de los aportes y ofrecer distintos medios de colaboración con la institución de forma clara y transparente.
- **Usuario:** Usuario común, sin necesidad de autenticación.
- **Información mostrada:** Se presenta una explicación sobre la finalidad de las donaciones, las actividades y proyectos que son financiados gracias a ellas, las distintas formas de colaborar con la institución y los medios de contacto disponibles para concretar una donación o solicitar más información.
    - Se mostrarán ejemplos de actividades financiadas reutilizando tarjetas provenientes de la sección **Actividades y Departamentos**.
    - Se ofrecerá acceso para descargar el Estatuto Oficial de IAM FACEA en formato PDF.
    - **Referencia al Estatuto Oficial:** Sección correspondiente a la administración de recursos institucionales, objetivos de la organización y desarrollo de actividades misioneras y estudiantiles.
- **Acciones disponibles:**
    - Conocer el propósito de las donaciones.
    - Visualizar algunas de las actividades que son sostenidas mediante los aportes recibidos.
    - Elegir una forma de colaboración (donación económica, materiales o voluntariado).
    - Iniciar una conversación mediante WhatsApp con un mensaje predeterminado según el tipo de colaboración seleccionado.
    - Descargar el Estatuto Oficial de IAM FACEA.
- **Tipo de interacción:**
    - **Contenido estático:** Explicaciones institucionales, estructura de la página, formas de colaboración y organización general de la interfaz.
    - **Contenido dinámico:** Tarjetas reutilizadas desde la sección de Actividades y Departamentos, imágenes institucionales y enlaces obtenidos desde la configuración del sistema o desde el *backend* en futuras etapas del proyecto.
- **Navegación:** Se accede desde la Landing Page mediante el botón **"Donar"** presente en la barra de navegación o desde la sección de Donaciones. Desde esta pantalla el usuario podrá regresar a cualquier sección del sitio mediante la Navbar.
- **Estado:**
    - 💡 **En idea**
- **Observaciones:** Esta pantalla busca generar confianza y transparencia, mostrando de forma concreta el impacto que tienen las donaciones dentro de IAM FACEA. Para mantener la coherencia visual del sitio, reutilizará las mismas tarjetas de la sección **Actividades y Departamentos**, permitiendo visualizar algunos de los proyectos que son posibles gracias a la colaboración de los donantes. Los botones de colaboración abrirán automáticamente una conversación de WhatsApp con un mensaje predefinido según el tipo de ayuda seleccionada, facilitando el contacto con la institución. Al igual que el resto del proyecto, la información y las imágenes permanecerán desacopladas del diseño, respetando la arquitectura de contenido definida para facilitar su futura integración con el *backend*.

## 6. Redes Sociales (sección Landing Page)

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/01_Usuario_Comun_UC/1_Landing_Page.html`

- **Objetivo:** Dar visibilidad a la comunidad de IAM FACEA en Instagram y facilitar el acceso directo a las publicaciones de su cuenta institucional desde la Landing Page.
- **Usuario:** Usuario común, sin necesidad de autenticación en el sitio.
- **Información mostrada:** Título y texto introductorio , enlace a la cuenta @iamfacea.uap y una galería de vistas previas de publicaciones y reels de Instagram.
    - **Referencia al Estatuto Oficial:** [https://www.instagram.com/iamfacea.uap/](https://www.instagram.com/iamfacea.uap/)
- **Acciones disponibles:**
    - Visualizar las vistas previas del contenido de Instagram.
    - Acceder directamente a la publicación o reel correspondiente al seleccionar su vista previa.
    - Acceder al perfil institucional de Instagram mediante el enlace @iamfacea.uap.
- **Tipo de interacción:**
    - **Contenido estático:** Título, descripción, identificación de la cuenta y estructura visual de la sección.
    - **Contenido dinámico:** Vistas previas y enlaces correspondientes a las publicaciones de Instagram, que podrán actualizarse. El mecanismo de actualización se definirá durante la implementación.
- **Navegación:** Forma parte de la Landing Page. Los enlaces dirigen al perfil o a la publicación específica en Instagram, como servicio externo.
- **Estado:** 🎨 **Diseño**
- **Observaciones:** Esta sección no constituye una pantalla independiente ni reemplaza el módulo de Publicaciones del sitio web. Cada vista previa deberá enlazar a su publicación original de Instagram. Se respetará el diseño HTML vigente, incluyendo la adaptación a diferentes tamaños de pantalla. No se establece todavía si el contenido se actualizará automáticamente o mediante gestión manual, ni se impone una integración técnica específica.

---

# 02. Pantallas Todos los Usuarios Autenticados (TU)

### Flujo de pantallas — Usuarios autenticados (Mermaid)

```mermaid
flowchart TD
  LOGIN["Login · Diseño"]
  REG["Completar Registro (Invitación) · Diseño"]
  REC["Recuperar Contraseña · Diseño"]
  NEW["Nueva Contraseña · Diseño"]
  PANEL["Panel de Herramientas · Diseño"]
  PERF["Mi Perfil · Diseño"]
  INV["Invitación enviada por administrador"]
  MAIL["Correo con enlace temporal"]
  ED["Gestión de publicaciones y Media Library · Diseño"]
  AD["Gestión de usuarios · Diseño"]
  TE["Tesorería y productos · Sin estado confirmado"]
  OUT["Cerrar sesión"]
  INV --> REG
  REG -->|Definir y confirmar contraseña; activar cuenta| LOGIN
  LOGIN -->|Olvidé mi contraseña| REC
  REC -->|Mensaje genérico; revisar correo| MAIL
  MAIL --> NEW
  NEW -->|Guardar nueva contraseña| LOGIN
  LOGIN -->|Autenticación correcta| PANEL
  PANEL --> PERF
  PERF -->|Consultar datos o cambiar contraseña| PERF
  PERF --> OUT
  PANEL --> OUT
  OUT --> LOGIN
  PANEL -->|Permisos de editor| ED
  PANEL -->|Permisos de administrador| AD
  PANEL -.->|Permisos de tesorería| TE
  COR["Administración del Coritario · En idea"]
  PANEL -.->|Usuarios autorizados| COR
  classDef design fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef unknown fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef social fill:#fce7f3,stroke:#db2777,color:#831843
  classDef whatsapp fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef action fill:#ffffff,stroke:#64748b,color:#334155,stroke-dasharray: 4 3
  class LOGIN,REG,REC,NEW,PANEL,PERF,ED,AD design
  class TE unknown
  class INV,MAIL,OUT action
  class COR idea
```

**Criterio de lectura:** azul = Diseño; amarillo = En idea o propuesta futura; gris = Sin estado confirmado; contorno discontinuo = acción, condición o referencia funcional, no pantalla con estado propio. Las fichas actuales prevalecen sobre los estados históricos de la imagen.

Este flujo se construye a partir de las fichas de acceso y autenticación y las referencias del diagrama de administrador. No existía una imagen de flujo independiente al comienzo de esta sección. Los enlaces de invitación y recuperación tienen validez limitada; el enlace de recuperación es de un solo uso.

### Acceso y autenticación

El sistema permitirá que los usuarios autorizados ingresen mediante correo electrónico y contraseña y accedan a las herramientas disponibles según sus roles y permisos.

Se deberá contemplar la protección de las áreas administrativas, la gestión segura de las sesiones y la posibilidad de recuperar el acceso cuando un usuario olvide su contraseña. Las cuentas y permisos serán gestionados conforme a las funcionalidades descritas en las pantallas de administración de usuarios.

Estas son necesidades funcionales: la tecnología, el mecanismo de autenticación y los detalles de implementación se definirán de acuerdo con la arquitectura vigente del proyecto.

## 1. Login

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/02_Todos_Usuarios_Autenticados_TU/1_Login.html`

- **Nombre pantalla:** Login
- 🖼️ **Imagen en Excalidraw**
    - Logo institucional
    - Formulario (Correo + Contraseña)
    - Botón "Iniciar sesión"
    - Recuperar contraseña
- **Objetivo:** Permitir que los usuarios registrados se autentiquen y accedan al Panel de Herramientas común, desde el cual podrán ingresar a los módulos habilitados según sus roles y permisos.
- **Usuario:** Administrador, Editor y Tesorero.
- **Información mostrada:** Formulario de autenticación compuesto por correo electrónico y contraseña.
    - Enlace para recuperar la contraseña.
    - **Referencia al Estatuto Oficial:** No aplica. Corresponde al sistema de autenticación de la aplicación.
- **Acciones disponibles:**
    - Iniciar sesión.
    - Recuperar contraseña.
- **Tipo de interacción:**
    - **Contenido estático:** Diseño del formulario, logotipo institucional y estructura de la pantalla.
    - **Contenido dinámico:** Validación de credenciales, autenticación del usuario y acceso al Panel de Herramientas con los módulos habilitados según sus roles y permisos.
- **Navegación:** Es la pantalla de acceso al sistema. Desde ella se puede acceder al proceso de recuperación de contraseña o ingresar al Panel de Herramientas tras una autenticación exitosa.
- **Estado:**
    - 🎨 **Diseño**
- **Observaciones:** El acceso al sistema se realizará mediante **correo electrónico y contraseña**. La autenticación será común para todos los roles (Administrador, Editor y Tesorero). Una vez autenticado, el usuario accederá al Panel de Herramientas, donde se mostrarán los módulos habilitados según sus roles y permisos. En futuras versiones podrá incorporarse autenticación en dos factores (2FA) como medida adicional de seguridad.

---

## 2. Completar Registro (Invitación)

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/02_Todos_Usuarios_Autenticados_TU/2_Completar_Registro.html`
- **Nombre pantalla:** Completar registro

- 🖼️ **Imagen en Excalidraw**
    - Información del usuario (Nombre, correo y roles)
    - Crear contraseña
    - Confirmar contraseña
    - Botón "Activar cuenta"
- **Objetivo:** Permitir que un usuario invitado complete la creación de su cuenta definiendo una contraseña personal.
- **Usuario:** Usuario invitado por un Administrador.
- **Información mostrada:** Información básica de la cuenta (nombre, correo electrónico y roles) junto con el formulario para definir la contraseña.
    - **Referencia al Estatuto Oficial:** No aplica.
- **Acciones disponibles:**
    - Definir contraseña.
    - Confirmar contraseña.
    - Activar la cuenta.
- **Tipo de interacción:**
    - **Contenido estático:** Formulario de activación y mensajes informativos.
    - **Contenido dinámico:** Validación del enlace de invitación, creación de la contraseña y activación de la cuenta.
- **Navegación:** Se accede únicamente mediante un enlace de invitación enviado por correo electrónico. Una vez completado el registro, el usuario será redirigido al Login.
- **Estado:**
    - 🎨 **Diseño**
- **Observaciones:** El enlace de invitación tendrá una fecha de vencimiento por razones de seguridad. El Administrador podrá generar una nueva invitación en caso de que la anterior haya expirado o no haya sido utilizada.

## 3. Recuperar Contraseña

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/02_Todos_Usuarios_Autenticados_TU/3_Recuperar_Contrasena.html`
- **Nombre pantalla:** Recuperar contraseña

- 🖼️ **Imagen en Excalidraw**
    - Explicación breve
    - Campo correo electrónico
    - Botón "Enviar enlace"
- **Objetivo:** Permitir que un usuario solicite el restablecimiento de su contraseña de forma segura.
- **Usuario:** Usuarios registrados.
- **Información mostrada:** Campo para ingresar el correo electrónico asociado a la cuenta.
    - **Referencia al Estatuto Oficial:** No aplica.
- **Acciones disponibles:**
    - Solicitar enlace de recuperación.
- **Tipo de interacción:**
    - **Contenido estático:** Formulario y mensajes informativos.
    - **Contenido dinámico:** Validación del correo y envío del enlace de recuperación.
- **Navegación:** Se accede desde la pantalla de Login. Tras enviar la solicitud, el usuario deberá revisar su correo electrónico para continuar el proceso.
- **Estado:**
    - 🎨 **Diseño**
- **Observaciones:** El sistema no revelará si el correo existe o no dentro de la plataforma, mostrando siempre un mensaje genérico para evitar la enumeración de cuentas.

---

## 4. Nueva Contraseña

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/02_Todos_Usuarios_Autenticados_TU/4_Nueva_Contrasena.html`
- **Nombre pantalla:** Nueva contraseña

- 🖼️ **Imagen en Excalidraw**
    - Nueva contraseña
    - Confirmar contraseña
    - Botón "Guardar contraseña"
- **Objetivo:** Permitir que un usuario establezca una nueva contraseña utilizando un enlace de recuperación válido.
- **Usuario:** Usuarios registrados.
- **Información mostrada:** Formulario para ingresar y confirmar la nueva contraseña.
    - **Referencia al Estatuto Oficial:** No aplica.
- **Acciones disponibles:**
    - Definir nueva contraseña.
    - Confirmar cambios.
- **Tipo de interacción:**
    - **Contenido estático:** Formulario y criterios mínimos de seguridad.
    - **Contenido dinámico:** Validación del enlace temporal y actualización de la contraseña en el sistema.
- **Navegación:** Se accede mediante el enlace enviado durante el proceso de recuperación de contraseña. Al finalizar, el usuario será redirigido al Login.
- **Estado:**
    - 🎨 **Diseño**
- **Observaciones:** El enlace de recuperación tendrá una validez limitada y solo podrá utilizarse una única vez.

---

---

## 5. Mi Perfil

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/02_Todos_Usuarios_Autenticados_TU/5_Mi_Perfil.html`
- **Nombre pantalla:** Mi Perfil

- 🖼️ **Imagen en Excalidraw**
    - Información personal
    - Cambiar contraseña
    - Información de la cuenta
    - Cerrar sesión

    Información

    - Nombre
    - Correo
    - Roles (solo lectura)
    - Foto de Perfil??
- **Objetivo:** Permitir que cada usuario gestione la información básica de su propia cuenta y su contraseña.
- **Usuario:** Administrador, Editor y Tesorero.
- **Información mostrada:** Datos personales de la cuenta y roles asignados.
    - **Referencia al Estatuto Oficial:** No aplica.
- **Acciones disponibles:**
    - Cambiar contraseña.
    - Visualizar información personal.
    - Cerrar sesión.
- **Tipo de interacción:**
    - **Contenido estático:** Diseño del perfil y estructura del formulario.
    - **Contenido dinámico:** Información del usuario autenticado y actualización de la contraseña.
- **Navegación:** Se accede desde cualquier panel administrativo mediante el menú de usuario.
-
    - **Estado:**
    - 🎨 **Diseño**
- **Observaciones:** Esta pantalla será común para todos los roles del sistema. Los roles asignados serán únicamente informativos y no podrán modificarse desde Mi Perfil. Cualquier cambio de roles se realizará desde Gestión de Usuarios por un Administrador autorizado. Podrá agregar o retirar los roles Editor y Tesorero de su propia cuenta, pero no podrá retirarse el rol Administrador.

---

## 6. Panel de Herramientas

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/02_Todos_Usuarios_Autenticados_TU/6_Panel_de_Herramientas.html`

**Objetivo:** Actuar como punto de entrada al sistema administrativo, centralizando el acceso a las distintas herramientas disponibles según los roles asignados al usuario autenticado. Esta pantalla organiza la navegación del CMS y permite incorporar nuevos módulos sin modificar la estructura principal del sistema.

**Usuario:** Todos los usuarios autenticados (Administrador, Editor, Tesorero o cualquier combinación de roles).

**Información mostrada:** Bienvenida personalizada al usuario, nombre del usuario autenticado, tarjetas de acceso a los módulos habilitados según sus roles, breve descripción de cada herramienta, roles que pueden acceder a cada módulo, estado del módulo (Disponible o Próximamente) y estadísticas generales del sistema.

**Referencia al Estatuto Oficial:** No se basa directamente en una sección específica del Estatuto, ya que corresponde a una herramienta administrativa destinada a gestionar el contenido institucional.

**Acciones disponibles:** Acceder a la Gestión de Publicaciones, acceder a la Media Library, acceder a la Gestión de Usuarios (según permisos), acceder al módulo de Tesorería y Productos (según permisos), acceder a futuros módulos administrativos, consultar información general del sistema, acceder al perfil del usuario y cerrar sesión.

**Tipo de interacción:**

**Contenido estático:** Diseño general del panel, distribución de las tarjetas, navegación y estructura visual.

**Contenido dinámico:** Usuario autenticado, roles asignados, módulos visibles según permisos, estados de los módulos y estadísticas generales obtenidas desde el *backend*.

**Navegación:** Se accede inmediatamente después del proceso de autenticación. Desde esta pantalla el usuario podrá ingresar a cualquiera de los módulos administrativos habilitados para su perfil y regresar nuevamente al Panel de Herramientas en cualquier momento.

**Estado:** 🎨 **Diseño**

**Observaciones:**

El Panel de Herramientas será una pantalla común a todos los usuarios autenticados, cuya finalidad será centralizar el acceso a los distintos módulos administrativos del sistema según los roles y permisos asignados.

Cada módulo contará con sus propias pantallas, herramientas y acciones específicas. El Panel de Herramientas funcionará exclusivamente como punto central de navegación hacia dichos módulos, sin concentrar directamente sus operaciones.

Un usuario que posea varios roles podrá acceder a todos los módulos habilitados por sus respectivos permisos.

Cada módulo se mostrará mediante un elemento visual de acceso que incluya un icono, el nombre del módulo, una breve descripción, los roles habilitados, el estado del módulo y el acceso correspondiente, respetando el diseño HTML de referencia. Se procurará reutilizar componentes existentes y facilitar la incorporación de nuevos módulos, manteniendo la coherencia visual y el flujo de navegación.

### Flujo de acceso a los módulos — Mermaid

```mermaid
flowchart TD
    L[Login] --> P[Panel de Herramientas]
    P -.->|Usuarios autorizados| C[Administración del Coritario · En idea]
    P -->|Permiso de administrador| A[Gestión de Usuarios]
    P -->|Permiso de editor| E[Gestión de Publicaciones]
    P -->|Permiso de editor| M[Media Library]
    P -->|Permiso de tesorero| T[Gestión de Tienda]

    A --> A1[Crear usuario]
    A --> A2[Editar usuario]
    E --> E1[Crear publicación]
    E --> E2[Editar publicación]
    T --> T1[Gestionar productos]
    T --> T2[Gestionar stock]

    classDef main fill:#dbeafe,stroke:#2563eb,color:#172554
    class P main
    classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
    class C idea
```

---

# 03. Pantallas Usuario Editor (UE)

### Flujo de pantallas — Editor (Mermaid)

```mermaid
flowchart TD
  LOGIN["Login · Diseño"]
  PANEL["Panel de Herramientas · Diseño"]
  EP["Listado de Publicaciones · Diseño"]
  EDIT["Crear / Editar Publicación · Diseño"]
  ML["Media Library (Biblioteca de Recursos) · Diseño"]
  SEL["Modal de Selección de Recursos · Diseño"]
  PRE["Vista previa de recurso · acción"]
  UP["Carga de archivos · modal sin estado propio"]
  COL["Colecciones por sección · organización prevista"]
  RES["Contenido específico: imágenes, PDF, videos, logos y banners"]
  GI["Gestión institucional · Sin estado confirmado"]
  CFG["Configuración · Sin estado confirmado"]
  GRV["Gestor de Recursos Visuales · Propuesta futura"]
  PERF["Mi Perfil · Diseño"]
  UA["Gestión de usuarios · Diseño · según permisos"]
  UT["Tesorería y productos · Sin estado confirmado · según permisos"]
  LOGIN --> PANEL
  PANEL --> EP
  EP --> EDIT
  EDIT -->|Guardar o regresar| EP
  PANEL --> ML
  ML --> PRE
  ML --> UP
  ML -.->|Agrupación opcional| COL
  COL --> RES
  ML --> RES
  EDIT -->|Seleccionar uno o varios recursos| SEL
  SEL -->|Confirmar o cancelar| EDIT
  SEL --> PRE
  PANEL -.-> GI
  PANEL -.-> CFG
  PANEL -.-> GRV
  GRV --> SEL
  GRV -->|Utilizar recursos existentes| ML
  PANEL --> PERF
  PANEL -->|Permisos de administrador| UA
  PANEL -.->|Permisos de tesorería| UT
  classDef design fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef unknown fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef social fill:#fce7f3,stroke:#db2777,color:#831843
  classDef whatsapp fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef action fill:#ffffff,stroke:#64748b,color:#334155,stroke-dasharray: 4 3
  class LOGIN,PANEL,EP,EDIT,ML,SEL,PERF,UA design
  class GRV idea
  class GI,CFG,UT unknown
  class PRE,UP,COL,RES action
```

**Criterio de lectura:** azul = Diseño; amarillo = En idea o propuesta futura; gris = Sin estado confirmado; contorno discontinuo = acción, condición o referencia funcional, no pantalla con estado propio. Las fichas actuales prevalecen sobre los estados históricos de la imagen.

Gestión Institucional y Configuración son propuestas históricas de módulos diferenciados, sin alcance confirmado. Configuración contempla el manejo dinámico de imágenes, textos institucionales, banners, enlaces externos y paleta de colores. El Gestor de Recursos Visuales tiene una descripción vigente propia: seleccionar imágenes de la Media Library para secciones institucionales, no administrar archivos. Las colecciones son opcionales y no una relación obligatoria. Los modales de carga y vista previa están descritos en la ficha de Media Library, sin estado individual confirmado.

## 1. Gestión de Publicaciones

### 1.1. Listado de Publicaciones

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/03_Usuario_Editor_UE/1_Gestion_de_Publicaciones/1.1_Listado_de_Publicaciones.html`

- **Objetivo**: Permitir al editor administrar todas las publicaciones de IAM FACEA desde una única pantalla, facilitando su búsqueda, organización y acceso rápido a las principales acciones de gestión.
- **Usuario**: **Editor**.
- **Información mostrada**: Se presenta el listado completo de publicaciones creadas por la institución, organizadas mediante tarjetas (cards) que muestran un resumen de la información principal de cada publicación.
    - Cada tarjeta mostrará la imagen principal, categoría, fecha, título y el estado actual de la publicación (Publicada, Privada o Programada).
    - El editor podrá visualizar únicamente la imagen principal de la publicación, independientemente de la cantidad de imágenes que contenga.
    - **Referencia al Estatuto Oficial**: Gestión del contenido institucional publicado por IAM FACEA.
- **Acciones disponibles**:
    - Crear una nueva publicación.
    - Buscar publicaciones.
    - Filtrar publicaciones por categoría.
    - Ordenar publicaciones por fecha.
    - Editar una publicación.
    - Visualizar el estado actual de una publicación.
    - Eliminar una publicación.
    - Acceder a la vista pública de una publicación para verificar su contenido.
- **Tipo de interacción**:
    - **Contenido estático**: Barra de navegación, filtros, buscador, botones de acción y estructura de las tarjetas.
    - **Contenido dinámico**: Listado de publicaciones, estado de cada publicación, filtros, búsquedas y acciones obtenidas mediante el *backend*.
- **Navegación:** Se accede desde el Panel de Herramientas seleccionando el módulo de Gestión de Publicaciones. Desde esta pantalla el editor podrá crear una nueva publicación o ingresar al editor de una publicación existente para modificar su contenido.
- **Estado**:
    - 🎨 **Diseño**
- **Observaciones**:

    Esta pantalla representa el **gestor de contenido** del sistema y constituye el punto de entrada principal para el trabajo del Editor.

    Cada publicación será representada mediante una **card**, permitiendo identificar rápidamente su contenido sin necesidad de abrirla. Además de la información principal, cada tarjeta incorporará un **indicador de estado**, permitiendo conocer de un vistazo si la publicación se encuentra:

    - 🟢 **Publicada**
    - 🟡 **Programada**
    - ⚪ **Privada**

    El estado podrá mostrarse mediante un distintivo visual (badge) acompañado de texto, evitando depender únicamente de iconos para mejorar la claridad de la interfaz.

    Cada tarjeta dispondrá de accesos rápidos a las acciones más frecuentes:

    - **Editar** la publicación.
    - **Visualizar** la publicación pública.
    - **Eliminar** la publicación.

    El diseño priorizará la rapidez de gestión sobre la visualización del contenido, permitiendo que el editor pueda administrar una gran cantidad de publicaciones de forma simple, manteniendo una interfaz limpia, consistente y escalable. A medida que aumente el volumen de publicaciones, los filtros y el buscador facilitarán la localización del contenido sin necesidad de dividir las publicaciones en múltiples pantallas.

    **Fecha de última edición:** Cada publicación podrá mostrar la fecha de su última modificación, permitiendo al editor identificar rápidamente cuándo fue actualizada por última vez. Esta información facilitará la gestión del contenido, especialmente cuando exista una gran cantidad de publicaciones, evitando la necesidad de abrir cada una para verificar su estado de actualización.


### 1.2. Crear / Editar Publicación

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/03_Usuario_Editor_UE/1_Gestion_de_Publicaciones/1.2_Crear_Editar_Publicacion.html`

- **Objetivo**: Permitir al editor crear y editar publicaciones de forma simple, flexible e intuitiva, facilitando la construcción del contenido mediante bloques independientes sin necesidad de utilizar formularios complejos.
- **Usuario**: **Editor**.
- **Información mostrada**: Se presenta un formulario con la información principal de la publicación (categoría, título, descripción e imagen principal), acompañado por un editor basado en bloques de contenido que permitirá construir la publicación completa.
    - **Referencia al Estatuto Oficial**: Toda la información publicada deberá corresponder a actividades, proyectos, eventos, comunicaciones y demás contenido institucional autorizado por IAM FACEA.
- **Acciones disponibles**:
    - Crear una nueva publicación.
    - Editar una publicación existente.
    - Seleccionar la categoría de la publicación.
    - Cargar la imagen principal.
    - Agregar, editar, eliminar y reordenar bloques de contenido.
    - Adjuntar imágenes, galerías, documentos y enlaces externos.
    - Configurar el estado de la publicación.
    - Definir una fecha de expiración (opcional).
    - Visualizar una vista previa antes de publicar.
    - Publicar la información.
- **Tipo de interacción**:
    - **Contenido estático**: Estructura del editor, formularios, botones y organización de la interfaz.
    - **Contenido dinámico**: Información de la publicación, bloques de contenido, imágenes, documentos, enlaces y configuración obtenida o almacenada mediante el *backend*.
- **Navegación:** Se accede desde el listado de publicaciones del módulo de Gestión de Publicaciones, al crear o editar una publicación. Desde esta pantalla el editor podrá regresar al listado de publicaciones o publicar una nueva comunicación institucional.
- **Estado**:
    - 🎨 **Diseño**
- **Observaciones**:

    La pantalla estará dividida en cuatro áreas principales:

    - **Información principal:** categoría, título, descripción e imagen principal de la publicación.
    - **Constructor de contenido:** editor basado en bloques independientes que permitirá construir el contenido completo de la publicación.
    - **Configuración de la publicación:** estado (publicada o privada) y fecha de expiración opcional.
    - **Vista previa:** representación de cómo se visualizará la publicación dentro del sitio web antes de ser publicada.

        El editor seguirá una arquitectura inspirada en herramientas como **Notion**, donde cada publicación se construye agregando bloques de contenido de forma progresiva. Cada bloque representará un tipo específico de información (texto, imagen, galería, documento o botón con enlace externo) y podrá incorporarse, eliminarse o reorganizarse según las necesidades de cada publicación.

        Esta arquitectura permitirá que el editor genere publicaciones simples o complejas utilizando siempre la misma interfaz, evitando formularios extensos y facilitando la incorporación de nuevos tipos de contenido en futuras versiones del sistema sin modificar la estructura principal de las publicaciones. La prioridad del diseño será ofrecer una experiencia de edición intuitiva, flexible y centrada en el contenido, permitiendo que cualquier integrante del equipo editorial pueda gestionar las comunicaciones institucionales sin requerir conocimientos técnicos.

        **Fecha de última edición:** Cada publicación podrá mostrar la fecha de su última modificación, permitiendo al editor identificar rápidamente cuándo fue actualizada por última vez. Esta información facilitará la gestión del contenido, especialmente cuando exista una gran cantidad de publicaciones, evitando la necesidad de abrir cada una para verificar su estado de actualización.


## 2. Media Library (Biblioteca de Recursos)

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/03_Usuario_Editor_UE/2_Media_Library/2_Media_Library.html`

### Media Library (Implementación prevista)

Con el objetivo de centralizar la administración de todos los recursos multimedia utilizados por el sitio web, el sistema incorporará una **Media Library**, encargada de almacenar y gestionar imágenes, documentos, videos y cualquier otro tipo de archivo utilizado por las distintas funcionalidades de la aplicación.

La Media Library no será el lugar desde donde se creen los contenidos, sino el repositorio común donde se visualizarán automáticamente todos los archivos cargados por el sistema. Cada vez que un editor incorpore una imagen, documento o recurso multimedia desde una publicación o cualquier otra sección editable, dicho archivo será almacenado mediante el sistema de almacenamiento de recursos multimedia y pasará a formar parte de la Media Library, quedando disponible para futuras reutilizaciones.

Desde esta pantalla será posible buscar recursos por nombre, filtrarlos por tipo de archivo y ordenarlos según distintos criterios. Además, cada recurso podrá visualizarse individualmente, renombrarse o eliminarse, siempre que no esté siendo utilizado por otros contenidos del sitio. En caso de encontrarse asociado a una o más publicaciones o secciones, el sistema impedirá su eliminación e informará al editor qué contenidos dependen de dicho recurso.

La Media Library estará diseñada como una herramienta escalable, preparada para almacenar cualquier tipo de archivo que la aplicación requiera en el futuro, evitando la duplicación de recursos y facilitando su reutilización desde un único repositorio central.

**Objetivo**

Centralizar todos los archivos multimedia utilizados por el sitio web institucional. Desde esta pantalla el editor puede visualizar, buscar, organizar y administrar imágenes, documentos y videos que posteriormente serán reutilizados en publicaciones y demás contenidos del sistema.

- **Usuario**
    - Editor
    - Administrador
- **Información mostrada**

    Se presenta un listado de todos los recursos multimedia almacenados en el sistema.

    Cada recurso muestra:

    - Vista previa del archivo.
    - Nombre del archivo.
    - Tipo de archivo (Imagen, PDF o Video).
    - Fecha de carga.
    - Tamaño del archivo.

    En la parte superior se muestran indicadores generales:

    - Cantidad de imágenes.
    - Cantidad de documentos.
    - Cantidad de videos.
    - **¿En qué sección del Estatuto Oficial de IAM FACEA se basa esta información?**

        No aplica. Corresponde a una herramienta interna de administración del sistema.

- **Acciones disponibles**
    - Subir nuevos archivos.
    - Buscar recursos por nombre.
    - Filtrar por tipo de archivo.
    - Ordenar por fecha de carga.
    - Visualizar un recurso en tamaño completo.
    - Renombrar un archivo.
    - Copiar la referencia del recurso.
    - Eliminar un archivo (previa confirmación).
- **Tipo de interacción**
    - **Contenido estático**
        - Estructura de la pantalla.
        - Barra superior.
        - Buscador.
        - Filtros.
        - Paginación.
    - **Contenido dinámico**
        - Archivos almacenados.
        - Resultados de búsqueda.
        - Filtros.
        - Ordenamiento.
        - Cantidad de recursos.
- **Navegación**

    Se accede desde el Panel de Herramientas seleccionando el módulo de Media Library, según los permisos del usuario.

    Desde esta pantalla pueden abrirse:

    - Modal de vista previa del recurso.
    - Modal de carga de archivos.
    - Modal de confirmación para eliminar recursos.
- **Estado**

    🎨 Diseño

- **Observaciones**
    - La Media Library funciona como un repositorio central para todo el contenido multimedia del sitio.
    - Los recursos almacenados podrán reutilizarse desde publicaciones, contenido institucional y futuras funcionalidades del sistema.
    - Cada tarjeta dispondrá de un menú de acciones representado por tres puntos (**⋮**) ubicado sobre la imagen, desde donde será posible:
        - Ver el recurso.
        - Renombrar el archivo.
        - Copiar la referencia del recurso.
        - Eliminar el archivo.
    - La edición de un archivo no modifica las publicaciones que ya lo estén utilizando; únicamente actualiza la información almacenada del recurso.
    - Esta pantalla corresponde al modo de **administración** de la Media Library. Cuando se requiera únicamente seleccionar archivos para una publicación, se utilizará el **Modal de Selección de Recursos**, que reutiliza esta misma interfaz pero en modo de selección.

### 2.1. Modal de Selección de Recursos

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/03_Usuario_Editor_UE/2_Media_Library/2.1.2_Modal_Seleccion_Multiple.html`
> - `Diseño Pantallas Facea/03_Usuario_Editor_UE/2_Media_Library/2.1.1_Modal_Seleccion_Individual.html`

**Objetivo:** Permitir al editor seleccionar uno o varios recursos multimedia ya existentes en la Media Library sin abandonar la pantalla desde la que está trabajando. El modal centraliza la selección de imágenes, documentos y videos para reutilizarlos en publicaciones y otros contenidos institucionales.

- **Usuario**
    - Editor
    - Administrador
- **Información mostrada**

    Se presenta una versión simplificada de la Media Library con los recursos disponibles en el sistema.

    Cada recurso muestra:

    - Vista previa del archivo.
    - Nombre del archivo.
    - Tipo de recurso (Imagen, PDF o Video).
    - Fecha de carga.
    - Tamaño del archivo (opcional).
    - Indicador visual de selección (círculo o check en la esquina superior derecha).
    - **¿En qué sección del Estatuto Oficial de IAM FACEA se basa esta información?**

        No aplica. Corresponde a una herramienta interna de administración del sistema.

- **Acciones disponibles**
    - Buscar recursos.
    - Filtrar por tipo de archivo.
    - Ordenar por fecha o nombre.
    - Seleccionar uno o varios recursos.
    - Confirmar la selección.
    - Cancelar y volver a la pantalla anterior.
    - Visualizar una imagen en tamaño completo mediante un modal de vista previa.
- **Tipo de interacción**
    - **Contenido estático**
        - Diseño del modal.
        - Botones y estructura de navegación.
    - **Contenido dinámico**
        - Recursos obtenidos desde la base de datos.
        - Búsquedas.
        - Filtros.
        - Estado de selección.
        - Cantidad de recursos disponibles.
- **Navegación**

    Se accede desde cualquier pantalla que requiera seleccionar un recurso multimedia, por ejemplo:

    - Crear Publicación.
    - Editar Publicación.
    - Futuro Gestor de Contenido Institucional.

    Al confirmar la selección, el modal se cierra y devuelve el recurso seleccionado a la pantalla de origen sin abandonar el flujo de edición.

- **Estado**

    🎨 Diseño

- **Observaciones**
    - Este modal reutiliza la estructura de la Media Library, pero adapta su comportamiento al modo de selección de recursos.
    - No permite editar, eliminar ni renombrar archivos.
    - Dependiendo del contexto, podrá funcionar en dos modos:
        - **Selección única**, por ejemplo para una imagen principal.
        - **Selección múltiple**, por ejemplo para una galería de imágenes.
    - El indicador de selección se mostrará mediante un círculo o check en la esquina superior derecha de cada recurso.
    - El objetivo es reutilizar un único componente de selección en todo el sistema editorial, evitando duplicar interfaces y manteniendo una experiencia consistente.

### Funcionamiento de la Media Library (Proyección)

La **Media Library** será el sistema encargado de administrar todos los recursos multimedia utilizados por el sitio web de IAM FACEA. Su objetivo será centralizar la gestión de imágenes, documentos y futuros recursos multimedia, permitiendo reutilizarlos en distintas secciones de la aplicación sin necesidad de duplicar archivos.

A diferencia de un simple explorador de archivos, la Media Library estará organizada mediante **colecciones**. Cada colección representará una sección o conjunto funcional del sitio web (por ejemplo: *Historia*, *Actividades y Departamentos*, *Landing Page* o *Institucional*), agrupando los recursos multimedia relacionados con dicha sección.

Los recursos multimedia podrán asociarse directamente a publicaciones, actividades, departamentos y otros contenidos, o agruparse en colecciones cuando resulte conveniente. Se priorizará su reutilización sin duplicar archivos, manteniendo la independencia entre los recursos, el contenido y su presentación visual. Esto permitirá actualizar las imágenes del sitio sin necesidad de rediseñar las pantallas.

Una misma imagen podrá pertenecer simultáneamente a varias colecciones, permitiendo reutilizar recursos institucionales en diferentes secciones del sitio sin necesidad de duplicarlos. Por ejemplo, una fotografía institucional podrá utilizarse en la Landing Page, en la sección Historia y en la página "Quiénes Somos", existiendo físicamente una única vez dentro del sistema.

Las publicaciones constituirán una excepción dentro de esta arquitectura. Aunque también utilizarán recursos multimedia, estos estarán asociados principalmente al contenido editorial generado por el Editor y tendrán un ciclo de vida independiente del contenido institucional. Sin embargo, el sistema permitirá que una publicación utilice recursos institucionales cuando el editor así lo decida, manteniendo siempre la separación lógica entre ambos tipos de contenido.

El sistema deberá contemplar desde su diseño inicial la futura integración de una biblioteca multimedia centralizada. Los recursos podrán almacenarse y administrarse mediante distintos mecanismos, procurando que los contenidos puedan reutilizarlos sin depender directamente de su ubicación física ni de una tecnología de almacenamiento específica.

---

### Gestión de referencias y eliminación de archivos (Proyección)

Los recursos multimedia y las secciones que los utilizan serán entidades independientes. Ninguna pantalla almacenará directamente un archivo, sino únicamente una referencia al recurso correspondiente.

Cuando una publicación, actividad, departamento o cualquier otra sección deje de utilizar una imagen, únicamente se eliminará la **referencia** que la vincula con dicho recurso. El archivo físico permanecerá almacenado dentro de la Media Library mientras continúe siendo utilizado por alguna otra sección del sistema.

Cada recurso multimedia podrá encontrarse asociado a múltiples colecciones o publicaciones de forma simultánea. Antes de eliminar definitivamente un archivo, el sistema verificará si existen referencias activas que continúen utilizándolo.

Cuando un recurso deje de tener referencias asociadas, pasará al estado **Sin uso (Orphan)**, permaneciendo disponible dentro de la Media Library hasta que un administrador decida eliminarlo definitivamente o se ejecute un proceso automático de limpieza configurado por el sistema.

Esta estrategia evita la eliminación accidental de recursos compartidos, garantiza la integridad del contenido institucional y facilita la reutilización de archivos multimedia en distintas partes del sitio web

---

# 04. Pantallas Usuario Administrador (UA)

### Flujo de pantallas — Administrador (Mermaid)

```mermaid
flowchart TD
  LOGIN["Login · Diseño"]
  PANEL["Panel de Herramientas · Diseño"]
  UL["Lista de Usuarios · Diseño"]
  UG["Crear / Editar Usuario · Diseño"]
  INV["Enviar o reenviar invitación por correo"]
  REG["Completar Registro (Invitación) · Diseño · usuarios autenticados"]
  REC["Recuperar Contraseña · Diseño"]
  NEW["Nueva Contraseña · Diseño"]
  PERF["Mi Perfil · Diseño"]
  DEN["Acceso denegado · Sin estado confirmado"]
  UD["Detalle de usuario · Sin estado confirmado como pantalla independiente"]
  VIS["Cantidad de visitantes · Sin estado confirmado"]
  MFA["Autenticación en dos factores · Propuesta futura"]
  OUT["Cerrar sesión"]
  LOGIN --> PANEL
  LOGIN -.-> MFA
  PANEL -->|Permisos de administrador| UL
  UL -->|Nuevo usuario o editar| UG
  UG -->|Guardar o cancelar| UL
  UG -->|Crear cuenta o reenviar invitación| INV
  INV --> REG
  REG -->|Definir contraseña y activar cuenta| LOGIN
  LOGIN --> REC
  REC -->|Enlace por correo| NEW
  NEW -->|Guardar contraseña| LOGIN
  PANEL --> PERF
  PERF --> OUT
  PANEL -.->|Permisos insuficientes| DEN
  DEN -->|Volver al panel| PANEL
  DEN --> OUT
  UL -.-> UD
  PANEL -.-> VIS
  OUT --> LOGIN
  classDef design fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef unknown fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef social fill:#fce7f3,stroke:#db2777,color:#831843
  classDef whatsapp fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef action fill:#ffffff,stroke:#64748b,color:#334155,stroke-dasharray: 4 3
  class LOGIN,PANEL,UL,UG,REG,REC,NEW,PERF design
  class DEN,UD,VIS unknown
  class MFA idea
  class INV,OUT action
```

**Criterio de lectura:** azul = Diseño; amarillo = En idea o propuesta futura; gris = Sin estado confirmado; contorno discontinuo = acción, condición o referencia funcional, no pantalla con estado propio. Las fichas actuales prevalecen sobre los estados históricos de la imagen.

La lista permite filtrar por rol y crear, editar, activar o desactivar usuarios. La gestión incluye nombre y apellido, correo, roles y estado: pendiente de activación, invitación vencida, activa e inactiva. El administrador no gestiona contraseñas. El gráfico histórico también menciona detalle de usuario (información general, historial de acceso futuro y reenvío de invitación), acceso denegado (mensaje de permisos insuficientes, volver al panel o cerrar sesión) y cantidad de visitantes. Se conservan como referencias sin estado confirmado; la información y el reenvío ya están contemplados en la gestión vigente, sin imponer una pantalla adicional. La autenticación en dos factores se mantiene como propuesta futura según la ficha de Login.

## Gestión de Usuarios

Con el objetivo de mantener un sistema simple, seguro y escalable, la administración de usuarios se basará en un modelo de **invitaciones**. El sistema no permitirá el registro libre de nuevos usuarios; únicamente un **Administrador** podrá crear cuentas y asignar los permisos correspondientes.

Al crear un nuevo usuario, el administrador únicamente deberá ingresar los datos básicos de la cuenta, como nombre, correo electrónico y uno o varios roles asignados (Editor, Tesorero o Administrador). Una vez creada la cuenta, el sistema enviará un enlace de invitación con una validez limitada, permitiendo que el propio usuario complete su registro definiendo su contraseña.

A partir de ese momento, el usuario podrá autenticarse utilizando únicamente su **correo electrónico** y la **contraseña** que él mismo estableció. El administrador nunca conocerá ni almacenará las contraseñas de los usuarios, limitándose exclusivamente a la gestión de cuentas y permisos.

Cada usuario será responsable de administrar su propia contraseña, pudiendo modificarla desde su perfil personal o recuperarla mediante el mecanismo de **"Olvidé mi contraseña"**, evitando la intervención del administrador en tareas relacionadas con la autenticación.

El rol Administrador concede exclusivamente los siguientes permisos administrativos de gestión de usuarios. Si la cuenta posee otros roles, también dispondrá de los permisos correspondientes a ellos:

- Crear nuevas cuentas de usuario.
- Asignar, agregar o retirar roles de las cuentas, incluida la propia para los roles Editor y Tesorero. No se permitirá retirar el rol Administrador de la propia cuenta. Se deberá respetar la regla de continuidad administrativa definida en la sección Permisos.
- Activar o desactivar cuentas de otros usuarios, sin dejar al sistema sin al menos un administrador activo. Un administrador no podrá desactivar su propia cuenta mientras posea dicho rol.
- Reenviar invitaciones cuando un usuario aún no haya completado su registro.
- Gestionar la lista de usuarios del sistema.

Esta arquitectura separa claramente la **administración de usuarios** de la **administración de credenciales**, mejorando la seguridad y simplificando el mantenimiento del sistema.

#### Flujo de funcionamiento

```
Administrador
        │
        ▼
Crear usuario
(Nombre + Correo + Roles)
        │
        ▼
Se genera una invitación temporal
        │
        ▼
El usuario recibe el enlace
        │
        ▼
Define su contraseña
        │
        ▼
Cuenta activada
        │
        ▼
Login
(Correo + Contraseña)
```

Esta estrategia permitirá que el sistema crezca sin modificar su arquitectura. Aunque inicialmente existirá un número reducido de usuarios (Administradores, Editores y Tesoreros), el mismo mecanismo podrá utilizarse para incorporar nuevos roles en el futuro, manteniendo una separación clara entre la gestión de permisos y la autenticación de los usuarios.

### 1. Lista de Usuarios

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/04_Usuario_Administrador_UA/1_Lista_Usuarios.html`

- **Imagen en Excalidraw**
    - Navbar administrativa
    - Buscador y filtro por rol
    - Tabla/Listado de usuarios
    - Botón "Nuevo usuario"

    Cada usuario mostrará:

    - Nombre
    - Correo
    - Rol
    - Estado
    - Editar
    - Activar/Desactivar

- **Objetivo:** Permitir al Administrador gestionar todas las cuentas del sistema y sus respectivos roles.
- **Usuario:** Administrador.
- **Información mostrada:** Listado de usuarios con nombre, correo electrónico, roles y estado de la cuenta.
    - **Referencia al Estatuto Oficial:** No aplica.
- **Acciones disponibles:**
    - Crear usuario.
    - Editar usuario.
    - Filtrar por rol.
- **Tipo de interacción:**
    - **Contenido estático:** Encabezados, filtros y estructura del listado.
    - **Contenido dinámico:** Usuarios obtenidos desde la base de datos.
- **Navegación:** Se accede desde el Panel de Herramientas seleccionando el módulo de Gestión de Usuarios, según los permisos del usuario. Desde el listado se puede abrir la pantalla de Crear / Editar Usuario.
-
    - **Estado:**
    - 🎨 **Diseño**

- **Observaciones:** El Administrador gestionará únicamente cuentas y permisos. Las contraseñas serán administradas exclusivamente por cada usuario.

---

### 2. Crear / Editar Usuario

> **Diseño HTML de referencia:**
>
> - `Diseño Pantallas Facea/04_Usuario_Administrador_UA/2.1_Crear_Usuario.html`
> - `Diseño Pantallas Facea/04_Usuario_Administrador_UA/2.2_Editar_Usuario.html`

- 🖼️ **Imagen en Excalidraw**
    - Información personal
    - Asignación de roles
    - Estado de la cuenta
    - Acciones (Guardar / Cancelar)

    Información personal

    - Nombre
    - Apellido
    - Correo electrónico

    Roles

    - Administrador
    - Editor
    - Tesorero

    Estado

    - Activo
    - Inactivo
- **Objetivo:** Permitir al Administrador crear nuevas cuentas de usuario y administrar la información, permisos y estado de las cuentas existentes desde una única pantalla.
- **Usuario:** Administrador.
- **Información mostrada:** Se visualizará la información general de la cuenta, incluyendo nombre, apellido, correo electrónico, roles asignados y estado actual del usuario dentro del sistema.
    - Para usuarios existentes también se mostrará el estado de activación de la cuenta (Pendiente, Activa o Inactiva).
    - **Referencia al Estatuto Oficial:** No aplica. Corresponde al módulo de administración del sistema.
- **Acciones disponibles:**
    - Crear una nueva cuenta de usuario.
    - Editar la información de un usuario existente.
    - Agregar o retirar roles asignados. En su propia cuenta, el administrador podrá agregar o retirar los roles Editor y Tesorero, pero no podrá retirarse el rol Administrador. Se deberá respetar la regla de continuidad administrativa.
    - Activar o desactivar cuentas, respetando la protección del último administrador activo y la prohibición de desactivar la propia cuenta mientras se posea el rol Administrador.
    - Reenviar la invitación de activación cuando el usuario aún no haya completado su registro.
    - Guardar o cancelar los cambios realizados.
- **Tipo de interacción:**
    - **Contenido estático:** Formulario de gestión, distribución de la información y botones de acción.
    - **Contenido dinámico:** Carga y actualización de la información del usuario, validación de correo electrónico, asignación de roles, consulta del estado de la cuenta y envío de invitaciones desde el *backend*.
- **Navegación:** Se accede desde la pantalla **Lista de Usuarios** al crear un nuevo usuario o seleccionar uno existente para su edición. Al finalizar la operación, el sistema regresa al listado de usuarios.
- **Estado:**
    - 🎨 **Diseño**
- **observaciones:** Esta pantalla centraliza todo el ciclo de vida de una cuenta de usuario. Al crear una nueva cuenta, el administrador únicamente deberá ingresar los datos básicos (nombre, correo electrónico y roles). Posteriormente, el sistema enviará automáticamente una invitación con un enlace temporal para que el usuario complete su registro definiendo su propia contraseña. Durante este proceso, la cuenta permanecerá en estado **Pendiente de activación**.

    Una vez que el usuario complete el registro, la cuenta pasará automáticamente al estado **Activa**, sin intervención del administrador. Si el enlace de invitación expira antes de ser utilizado, el estado cambiará a **Invitación vencida**, permitiendo al administrador reenviar una nueva invitación desde la misma pantalla. Asimismo, una cuenta activa podrá pasar al estado **Inactiva** cuando el administrador decida deshabilitar temporalmente el acceso del usuario, conservando toda su información para una futura reactivación.

    De esta forma, el ciclo de vida de una cuenta estará compuesto por los siguientes estados:

    - 🟡 **Pendiente de activación:** La cuenta fue creada y la invitación fue enviada, pero el usuario aún no completó el registro.
    - 🟠 **Invitación vencida:** El enlace de activación expiró antes de ser utilizado. El administrador podrá reenviar una nueva invitación.
    - 🟢 **Activa:** El usuario completó el registro y puede acceder al sistema.
    - ⚪ **Inactiva:** La cuenta permanece registrada, pero no tiene permiso para iniciar sesión hasta ser reactivada por un administrador.

    Esta arquitectura permite administrar las cuentas de forma segura sin que el administrador tenga acceso a las contraseñas de los usuarios, separando completamente la gestión de permisos de la administración de credenciales y facilitando futuras ampliaciones del sistema de autenticación.


# 05. Pantallas Usuario Tesorero (UT)

### Flujo de pantallas — Tesorero (Mermaid)

```mermaid
flowchart TD
  LOGIN["Login · Diseño"]
  PANEL["Panel de Herramientas · Diseño"]
  ST["Stock · Sin estado confirmado"]
  PR["Creación o edición de producto · Sin estado confirmado"]
  MS["Manejo de stock · Sin estado confirmado"]
  ENC["Gestión de encargos · Sin estado confirmado"]
  PED["Pedidos recibidos · Sin estado confirmado"]
  RV["Reporte de ventas · Sin estado confirmado"]
  LIST["Listado de productos"]
  LOT["Registrar nuevo lote de productos"]
  ENC_LIST["Listado de productos por crear, sin stock"]
  XLS["Exportación a Excel"]
  WA["WhatsApp · Servicio externo"]
  PERF["Mi Perfil · Diseño"]
  LOGIN --> PANEL
  PANEL -.->|Permisos de tesorería| ST
  PANEL --> PERF
  ST --> LIST
  ST --> LOT
  LIST --> PR
  LOT --> MS
  ST --> ENC
  ENC --> ENC_LIST
  ST --> PED
  PED -->|Gestión de pedidos| WA
  ST --> RV
  RV --> XLS
  classDef design fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef idea fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef unknown fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef social fill:#fce7f3,stroke:#db2777,color:#831843
  classDef whatsapp fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef action fill:#ffffff,stroke:#64748b,color:#334155,stroke-dasharray: 4 3
  class LOGIN,PANEL,PERF design
  class ST,PR,MS,ENC,PED,RV unknown
  class LIST,LOT,ENC_LIST,XLS action
  class WA whatsapp
```

**Criterio de lectura:** azul = Diseño; amarillo = En idea o propuesta futura; gris = Sin estado confirmado; contorno discontinuo = acción, condición o referencia funcional, no pantalla con estado propio. Las fichas actuales prevalecen sobre los estados históricos de la imagen.

Se conserva el detalle del gráfico específico: listado de productos, registro de lotes, encargos de productos sin stock, reporte exportable a Excel y gestión de pedidos mediante WhatsApp. No hay fichas individuales actuales para estos módulos; no se confirma su diseño ni su alcance definitivo. Se incorpora el Panel de Herramientas común según la navegación vigente.

## Futura implementación — Gestor de Recursos Visuales

Como posible evolución del sistema, se contempla la incorporación de un **Gestor de Recursos Visuales**, cuya finalidad será administrar las imágenes utilizadas en aquellas secciones del sitio cuyo contenido permanece mayormente estático, como la Landing Page u otras páginas institucionales.

A diferencia de la Media Library, este módulo no administrará archivos, sino que permitirá decidir qué recurso visual debe mostrarse en cada sección de la página utilizando imágenes previamente almacenadas en la Media Library.

En una primera instancia, el objetivo será permitir que el editor cambie fácilmente las imágenes de estas secciones sin necesidad de modificar el código de la aplicación. En versiones posteriores, esta funcionalidad podría ampliarse incorporando la posibilidad de programar automáticamente el cambio de determinadas imágenes según fechas específicas, estaciones del año, campañas institucionales u otros períodos definidos por la organización.

Esta funcionalidad se plantea como una futura extensión del sistema y no forma parte del alcance de la primera implementación, priorizando inicialmente la edición manual de los contenidos visuales antes que la automatización de su actualización.

> **Planificación de las etapas de implementación:** Las prioridades y el orden de desarrollo se documentan en la [hoja de ruta de implementación](implementation-roadmap.md), y las decisiones técnicas en el [stack tecnológico](../development/technology-stack.md). El Screen Map se concentra en las secciones, pantallas y necesidades funcionales del sistema.
>

## Media Library — Principios para el diseño y desarrollo del sistema

**Objetivo:** Contemplar desde el diseño inicial del sistema la futura incorporación de una biblioteca central de recursos multimedia, incluso si sus herramientas de administración se desarrollan en una etapa posterior.

**Recursos independientes del contenido:** Las imágenes, documentos y demás recursos multimedia deben poder existir independientemente de las publicaciones, actividades, departamentos u otras secciones que los utilizan. No se debe asumir que cada archivo pertenece exclusivamente a un contenido o pantalla.

**Relaciones y reutilización:** Al definir el modelo de información y la estructura de la base de datos, se deberá prever la posibilidad de relacionar los recursos multimedia con diferentes contenidos mediante asociaciones entre entidades. Un mismo recurso podrá utilizarse en múltiples lugares sin necesidad de duplicarlo. La forma concreta de implementar estas relaciones se decidirá durante el diseño técnico.

**Gestión de referencias:** Quitar un recurso de una publicación o sección no debería implicar eliminar el archivo compartido. Antes de eliminar definitivamente un recurso, deberá contemplarse si sigue siendo utilizado en otra parte del sistema.

**Evolución progresiva:** La Media Library podrá incorporarse funcionalmente más adelante, pero las decisiones iniciales sobre el contenido y sus relaciones deberán evitar dependencias innecesarias que dificulten esa incorporación.

**Alcance de esta documentación:** Se establece un criterio funcional y de diseño de información, no una estructura obligatoria de tablas, endpoints, componentes, lenguajes ni servicios.

---

# Coritario Digital

**Estado:** 💡 En idea.

Se contempla la incorporación de un módulo de Coritario Digital como parte del sistema IAM FACEA.

Por el momento, no se prevé un acceso directo al Coritario desde la Landing Page. Sin embargo, se aprovechará el Panel de Herramientas como nexo de acceso a su módulo de administración.

Se incorporará una herramienta denominada Coritario, desde la cual los usuarios autorizados podrán gestionar, editar y organizar su contenido. Los roles y permisos específicos se definirán posteriormente.

## Documentación y desarrollo independiente

El Coritario contará con su propio Screen Map y documentación funcional, donde se definirán sus pantallas, funcionalidades, flujos de navegación, mecanismos de acceso y herramientas de administración. Esta documentación independiente se desarrollará más adelante; por el momento, la idea del módulo deberá tenerse en cuenta en la planificación general del proyecto.

Su desarrollo podrá realizarse en paralelo con otros módulos del sistema, sin establecer un orden de implementación obligatorio en esta instancia.

El presente documento únicamente establece la relación general del Coritario con el sistema IAM FACEA. Sus especificaciones particulares se desarrollarán en una documentación independiente.

# Experiencias de Alumnos

**Estado:** 💡 En idea — Propuesta de contenido institucional, sujeta a evaluación y cambios.

**Objetivo:** Dar espacio a integrantes de la comisión de IAM FACEA para que compartan, en primera persona, sus experiencias personales dentro del grupo misionero.

**Descripción de la idea:** Se propone incluir testimonios de personas que participan en la comisión, posiblemente provenientes de diferentes departamentos, para que cuenten con sus propias palabras cómo viven su participación, qué experiencias han tenido y qué significa para ellas formar parte del grupo misionero.

**Posible uso en el sitio:** Estos relatos podrían ayudar a mostrar el lado humano de IAM FACEA y acercar a los visitantes a las vivencias de sus integrantes. La ubicación de esta sección dentro de la página se evaluará más adelante.

**Observaciones:** Por el momento no se define una pantalla específica, un diseño, un formato definitivo de presentación ni un mecanismo de carga o administración de testimonios. La propuesta queda registrada para desarrollarla posteriormente.

# Integrantes comisión

**Estado:** 💡 En idea.

Se contempla la posibilidad de incorporar una sección en la Landing Page destinada a presentar a los integrantes de la comisión de IAM FACEA.

# Calendario para Comisión

**Estado:** 💡 En idea — Funcionalidad futura, sujeta a evaluación y cambios.

**Objetivo:** Incorporar un calendario digital que permita a los integrantes de la comisión de IAM FACEA y a otras personas interesadas mantenerse informados sobre las reuniones, actividades, eventos y fechas importantes de la institución.

**Descripción de la idea:** Disponer de un calendario centralizado y actualizado que pueda compartirse mediante un enlace directo, evitando la necesidad de distribuir nuevas versiones cada vez que se modifique su contenido.

**Acceso y visualización:** Por el momento, no se contempla un acceso directo desde la Landing Page. Las personas que dispongan del enlace podrán consultar el calendario sin necesidad de iniciar sesión.

**Gestión y edición:** La administración del calendario se realizará mediante una herramienta accesible desde el Panel de Herramientas. Únicamente los usuarios autenticados que cuenten con los permisos correspondientes podrán crear, modificar o eliminar eventos.

**Observaciones:** Esta funcionalidad se registra inicialmente como una idea. Su diseño, funcionamiento, roles, permisos y demás especificaciones se definirán en futuras etapas del proyecto.