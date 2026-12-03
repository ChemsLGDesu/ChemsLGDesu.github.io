Actúa como un Senior Frontend Developer, Creative Coder y UI/UX Designer. Vas a rediseñar por completo mi portafolio personal estático para GitHub Pages inspirándote en la dirección de arte, arquitectura visual e interacciones de https://www.eightythree-design.de/website-erstellen-lassen/, pero adaptado 100% a mi perfil de Game Developer, Programador C#, Game Designer y UI Designer.

### PASO 1: LECTURA OBLIGATORIA DE CONTEXTO Y BITÁCORA
Antes de modificar cualquier archivo:
1. Lee completamente `Agentes/Cerebro/Bitacora_Portafolio.md` para conocer el estado actual, reglas del repositorio, decisiones técnicas y datos ya verificados.
2. Revisa `index.html`, `css/style.css`, `js/script.js` y la carpeta `img/` actuales para extraer y conservar todos mis textos, enlaces reales y estructura de archivos sin perder información.
3. No inventes testimonios de clientes falsos, premios ni métricas ficticias. Usa exclusivamente mi información real documentada en la bitácora y en el código actual.

### PASO 2: DIRECCIÓN DE ARTE Y SISTEMA VISUAL (ESTILO EIGHTYTHREE DESIGN)
Mantén el stack actual 100% puro y sin CDN externos (`index.html`, `css/style.css`, `js/script.js`, compatible con `.nojekyll` y GitHub Pages), aplicando este sistema visual:
1. **Paleta de colores:**
   - Fondo principal: negro carbón `#09090B` y superficies elevadas `#111216` con bordes sutiles `rgba(255, 255, 255, 0.08)`.
   - Acento principal: dorado/ámbar cálido `#E5B567` (hover `#F2C97D`) para palabras destacadas en titulares, botones primarios, líneas activas y estados de enfoque.
   - Acentos secundarios suaves para índices numerados (`01`–`06`): `#E5B567`, `#E88D9B`, `#7CC4FA`, `#7AE0B8`, `#B69DF8`, `#8CE08A`.
   - Texto principal: `#F4F4F6`; texto secundario: `#9CA3AF`.
2. **Tipografía de contraste editorial + técnico:**
   - Títulos Hero y de sección: tipografía sans-serif moderna con `font-weight: 200` / `300`, `line-height: 1.05`, tracking negativo (`-0.03em`) y palabras clave resaltadas en color ámbar `#E5B567` (ej. *"Los buenos juegos no surgen al azar."*).
   - Etiquetas, índices, navegación y metadatos: fuente monoespaciada en mayúsculas (`0.72rem` a `0.8rem`, `letter-spacing: 0.14em`).

### PASO 3: ESTRUCTURA DE SECCIONES E INTERACCIONES
Implementa las siguientes secciones en `index.html` con transiciones suaves y diseño responsive (mobile-first):

1. **Header Fijo Minimalista:**
   - Izquierda: Monograma lineal estilo wireframe (`JG`) + `JAMES GOÑE`.
   - Centro-derecha: Navegación numerada con efecto hover y estado activo por scrollspy:
     - `01 HABILIDADES ▾` (con menú desplegable oscuro que lista mis 6 áreas técnicas numeradas `01` a `06` con su etiqueta de motor/herramienta a la derecha y scroll suave a cada bloque).
     - `02 PROYECTOS`
     - `03 FILOSOFÍA`
     - `04 SOBRE MÍ`
   - Derecha: Botón enmarcado con borde ámbar fino y punto verde pulsante (`● CONTACTO DIRECTO`).
   - En móvil: menú hamburguesa accesible con fondo sólido `#09090B` (sin transparencia que deje ver el fondo) y cierre automático al pulsar un enlace.

2. **Hero Section + Fondo Wireframe en `<canvas>` + Barra de Ruta Inferior:**
   - **Fondo interactivo (`<canvas>` ligero en Vanilla JS):** Dibuja una escena arquitectónica/geométrica en perspectiva *wireframe* (líneas finas en ámbar tenue y blanco translúcido que evocan mallas 3D de motor de juego / OpenGL) acompañada de orbes/partículas bokeh doradas suaves que reaccionan sutilmente al movimiento del cursor y al scroll. Respeta `prefers-reduced-motion`.
   - **Contenido Hero:**
     - Eyebrow monospace: `GAME DEVELOPER · PROGRAMADOR C# · GAME & UI DESIGNER`
     - H1 gigante: `Los buenos juegos no surgen al azar.` (con `al azar.` en `#E5B567`).
     - Subtítulo: `Surgen cuando la arquitectura de código escalable, el Game Design y una interfaz limpia trabajan como un solo sistema.`
     - Línea de especificaciones monospace en ámbar: `UNITY · UNREAL ENGINE 5 · C# MODULAR · UI TOOLKIT · OPENGL / FREEGLUT`
     - Dos botones: `EXPLORAR PROYECTOS ↗` (fondo sólido ámbar `#E5B567`, texto oscuro) y `DESCUBRIR EL PROCESO ↓` (subrayado minimalista).
   - **Barra de Progreso de Ruta (estilo estación):**
     - Línea horizontal con 6 nodos interactivos (`01 INICIO`, `02 HABILIDADES`, `03 PROYECTOS`, `04 FILOSOFÍA`, `05 PERFIL`, `06 CONTACTO`), indicador dinámico `"ESTÁS AQUÍ"` que avanza según la sección visible en pantalla, y coordenada derecha `LIMA, PERÚ · PORTAFOLIO INTERACTIVO`.

3. **Manifiesto + Cinta de Tecnologías (Marquee):**
   - Titular centrado grande: `Diferente. A propósito.` con un halo radial ámbar sutil detrás y breve párrafo sobre diseño de sistemas modulares, ScriptableObjects y código limpio en Unity/C#.
   - Cinta horizontal continua (pausable al pasar el cursor) con mis tecnologías: `UNITY`, `UNREAL ENGINE 5`, `C#`, `UI TOOLKIT`, `UNITY GAMING SERVICES`, `SCRIPTABLEOBJECTS`, `OPENGL / FREEGLUT`, `OPENCODE & MCP`, `GIT / GITHUB`.

4. **Sección `01 HABILIDADES` (Bloques con Wireframe y Etiquetas Interactivas):**
   - Organizada en 3 grandes bloques visuales con numeración monospace (`01 / 03`, `02 / 03`, `03 / 03`), descripción clara y chips/etiquetas técnicas:
     - **01 · Programación y Arquitectura:** C# estructurado, ScriptableObjects, patrones de diseño, estructuras de datos escalables, C++ y fundamentos de OpenGL/FreeGLUT.
     - **02 · Motores y Flujo con IA:** Unity, Unreal Engine 5, integración de MCP Unity y OpenCode para agentes de IA, Git y GitHub Desktop.
     - **03 · Game Design & UI/UX:** Diseño de mecánicas y sistemas jugables, interfaces limpias y responsivas con Unity UI Toolkit, y servicios online con Unity Gaming Services (Cloud Save, Matchmaker).

5. **Sección `02 PROYECTOS` (Vitrina Interactivo-Editorial):**
   - Barra de filtros superior (`TODOS (6)`, `COMPLETADOS (4)`, `EN DESARROLLO (2)`) e índice lateral numerado (`01` a `06`).
   - Cada tarjeta/bloque de proyecto debe conservar los 6 proyectos exactos de mi bitácora con su SVG/imagen en `img/projects/`, título grande, descripción enfocada en arquitectura/diseño y una **barra inferior de ficha técnica en 3 columnas**:
     1. **01 · The Angel of The Road** — Rol: `Game Designer & UI Designer` | Estado: `Completado` | Link: `https://github.com/ChemsLGDesu/TheAngelOfTheRoad`
     2. **02 · Naval Warfare** — Rol: `Programador & Game Developer` | Estado: `Completado` | Link: `https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF`
     3. **03 · RhythmPath** — Rol: `Creador` | Estado: `En desarrollo` | Link: `https://github.com/ChemsLGDesu/RhythmPath`
     4. **04 · Operación Éxodo** — Rol: `Contribuidor / Game Developer` | Estado: `Completado` | Link: `https://github.com/Diego27SEN/OPERACIONEXODO`
     5. **05 · Duelo de Gremios** — Rol: `Creador` | Estado: `En desarrollo` | Tecnologías: `Unity, UGS, Cloud Save, Matchmaker, UI Toolkit` | Estado repo: `Código privado`
     6. **06 · Aventura Narrativa Histórica (Guerra del Pacífico)** — Rol: `Game Designer & UI Developer` | Estado: `Completado` | Tecnologías: `ScriptableObjects, Árboles de decisión, UI Toolkit` | Estado repo: `Código privado`
   - Asegúrate de que todos los enlaces externos tengan `target="_blank" rel="noopener noreferrer"` y que los proyectos privados muestren un badge claro (`CÓDIGO PRIVADO / DEMO BAJO CONSULTA`) en lugar de enlaces rotos.

6. **Sección `03 FILOSOFÍA Y PERFIL` (Con Tarjeta "Ticket de Proyecto"):**
   - Columna izquierda: Presentación directa de **James Deyvi Goñe Lozano** (*"No solo código funcional. Sistemas que escalan."*), destacando mi enfoque en código limpio, modularidad y diseño de interfaces.
   - Columna derecha: **Tarjeta estilo Ticket / Pase Técnico** (`PROYECTO · 01 — TU IDEA -> EN PRODUCCIÓN`) con encabezado monospace, badge `DISPONIBLE`, filas estructuradas (`UBICACIÓN: Lima, Perú`, `ESPECIALIDAD: Game Dev · C# · Game & UI Design`, `ARQUITECTURA: Modular & Escalable`, `CORREO: jamesgonelozano@gmail.com`) y código de barras decorativo CSS.
   - Debajo: Grid de **3 Principios de Ingeniería y Diseño** (Escalabilidad ante todo, Claridad en la UI, Iteración orientada a mecánicas) con numeración `01`, `02`, `03`.

7. **Sección `04 CONTACTO` (Tablero Digital "Estación Final"):**
   - Cabecera estilo tablero digital de estación (`ESTACIÓN FINAL · CONTACTO`) con reloj local actualizado en JS y estado `ABIERTO A PROYECTOS Y COLABORACIONES`.
   - Tarjetas de contacto directo:
     - Correo: `jamesgonelozano@gmail.com` con botón `COPIAR CORREO` (feedback visual `"¡Copiado!"`) y botón `ABRIR EN CORREO ↗` (`mailto:jamesgonelozano@gmail.com`).
     - GitHub: `https://github.com/ChemsLGDesu`
     - Upwork: conservar el enlace actual y dejar un comentario `<!-- TODO: Reemplazar con URL exacta de perfil Upwork -->`.
   - Formulario rápido sin backend: pills seleccionables para el tema (`Videojuego Unity / UE5`, `Programación C#`, `Game Design / UI`, `Colaboración`), campos de nombre/mensaje y botón `PREPARAR MENSAJE ↗` que construye automáticamente el `mailto:` con asunto y cuerpo formateados.

### PASO 4: VALIDACIÓN Y ACTUALIZACIÓN DE BITÁCORA
1. Verifica que no exista ningún desbordamiento horizontal (`scrollWidth === clientWidth`) tanto en `390px` (móvil) como en `1440px` (escritorio).
2. Comprueba la sintaxis de JavaScript (`node --check js/script.js`) y que todas las rutas locales de `img/` existan.
3. Registra esta actualización con fecha y detalle de cambios al final de `Agentes/Cerebro/Bitacora_Portafolio.md` siguiendo su mismo formato.