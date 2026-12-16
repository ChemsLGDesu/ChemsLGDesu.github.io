# Bitácora del Portafolio — James Goñe

**Última actualización:** 16 de diciembre de 2026
**Ruta del proyecto:** `C:\Users\James\Videos\TECSUP\GitHubDesktop\ChemsLGDesu.github.io`
**Estado general:** recorrido 3D con monumentos por estación, fichas GDD por proyecto y gameplay en video de The Angel of The Road integrados y validados en navegador. Pendiente commit, push y despliegue en GitHub Pages.

---

## 1. Resumen del proyecto

Landing page estática para GitHub Pages con el perfil de **James Deyvi Goñe Lozano** (Game Developer, Programador C#, Game Designer & UI Designer).

- **Stack:** HTML5 semántico + CSS3 + JavaScript vanilla. Sin frameworks ni CDN: el recorrido 3D se dibuja en Canvas 2D con proyección en perspectiva propia.
- **Diseño:** experiencia de estudio de videojuegos: preloader «Partida.», HUD split-flap, túnel wireframe ámbar/cian controlado por scroll, paneles técnicos y portadas SVG animadas.
- **Ruta de 5 estaciones:** `01 INICIO` → `02 HABILIDADES` → `03 PROYECTOS` → `04 ARQUITECTURA` → `05 CONTACTO`, sincronizada con la barra fija inferior.
- **Brief de referencia vigente:** `Agentes/Promts/Entorno3D.md` (entorno 3D por estaciones + fichas GDD, 3 dic 2026). El brief anterior inmediato es `Agentes/Promts/DiseñoFinal.md` (navegación y escena fija); los anteriores (`Pront para el Portafolio.md`, `Diseño_Portafolio.md`, `DiseñoVisual.md`) quedan documentados en la cronología.

---

## 2. Decisiones tomadas

| Tema | Decisión | Motivo |
|---|---|---|
| CSS | CSS propio en `css/style.css` | El brief permitía `style.css` si no se usaba Tailwind. Da control total del diseño sin depender de un CDN. |
| Escena 3D | Canvas 2D con proyección en perspectiva propia | Evita un CDN y mantiene control total del trazo, el rendimiento y `prefers-reduced-motion`. |
| Portadas | 6 SVG animados únicos (`img/projects/*.svg`) | Reemplazan el placeholder repetido; el `<img>` se puede cambiar por un `.gif`/`.png` real sin tocar el layout. |
| Estados | 4 completados + 2 en desarrollo | El brief de rediseño (3 dic 2026) confirma esta distribución. |
| Upwork | Enlace real al perfil freelance | Se proporcionó la URL: `https://www.upwork.com/freelancers/~0150d627432b9f35e4`. |
| GDD | Vista de documento a pantalla completa con ruta hash `#/proyecto/<slug>` | Permite enlazar cada ficha y volver a la estación `03` sin recargar ni perder el estado del canvas. |
| Monumentos | Cinco geometrías wireframe propias por estación | Portal (`01`), torres (`02`), puente central (`03`), cúpula (`04`) y faro (`05`) refuerzan la lectura de cada parada y respetan el reparto izquierda/derecha del brief. |

---

## 3. Cronología de cambios

### 5 de noviembre de 2026 — Reconstrucción completa

1. **Lectura del brief** `Agentes/Promts/Pront para el Portafolio.md`.
2. **Limpieza del sitio anterior:** se eliminaron `index.html`, `README.md`, `MEDIA-PENDIENTE.md`, `css/`, `js/`, `img/` y `video/` del portafolio previo (Juan Neyra). Se conservaron `.git` y `.nojekyll`.
3. **Creación de la estructura nueva:**
   - `index.html`: header sticky, menú móvil, hero con tarjeta de código C# (`PlayerState.cs`), ticker de tecnologías, skills en 3 tarjetas + 3 principios, 6 proyectos con filtros, contacto y footer.
   - `css/style.css`: variables de color, tipografías, layout responsive, animaciones de reveal, `prefers-reduced-motion`.
   - `js/script.js`: menú móvil accesible, header con scroll, scrollspy, reveal con IntersectionObserver, filtros de proyectos y año dinámico.
   - `img/projects/placeholder.svg` e `img/favicon.svg`.
4. **Correcciones aplicadas:**
   - **Overflow horizontal del hero:** `min-width: 0` en `.hero__inner > *`, `.hero__panel` y `.codecard`; `max-width: 100%` en `.codecard` y `.code`.
   - **Scrollspy:** se cambió el cálculo por `getBoundingClientRect()` con un marcador al 28% del viewport. Ahora la sección activa cambia también al entrar por ancla (`#proyectos`, `#contacto`).
   - **Menú móvil:** fondo sólido `var(--bg)` en lugar de translúcido; se eliminó el `backdrop-filter` que dejaba ver el hero detrás.
   - **Limpieza:** se quitaron las clases sin regla CSS `hero__content` y `codecard__meta`.
5. **Commit y push:** se creó el commit `a34c8f1` ("Portafolio Creado") en la rama `Principal` y se subió a `origin`. La rama `main` conserva el portafolio anterior.

### 3 de diciembre de 2026 — Rediseño editorial completo

1. **Lectura de contexto:** se revisaron `Agentes/Promts/Diseño_Portafolio.md`, esta bitácora, `index.html`, `css/style.css`, `js/script.js`, `img/` y los activos existentes antes de modificar nada.
2. **Sistema visual:** se reemplazó la estética anterior por una dirección editorial/técnica inspirada en eightythree: fondo `#09090B`, superficies `#111216`, ámbar `#E5B567`, seis acentos numerados, tipografía sans de pesos 200/300, etiquetas mono en mayúsculas y rejillas sutiles. Sin Google Fonts ni CDN: se usan pilas del sistema (`Segoe UI Variable`, `Cascadia Code`) y no hay peticiones externas de assets.
3. **Nueva estructura de `index.html`:**
   - Header fijo con monograma wireframe `JG`, navegación numerada, dropdown de 6 áreas técnicas y CTA `● CONTACTO DIRECTO`.
   - Hero con `<canvas>` (malla en perspectiva + bokeh), H1, subtítulo, especificaciones, dos botones y barra de ruta de 6 estaciones con `ESTÁS AQUÍ`.
   - Manifiesto `Diferente. A propósito.`, halo radial y marquee de tecnologías pausable.
   - Habilidades en 3 bloques (`01 / 03`…) con 6 anclas técnicas (`#skill-csharp`…`#skill-uiux`).
   - Proyectos con filtros, índice lateral, 6 tarjetas, ficha técnica de 3 columnas y badge de código privado.
   - Filosofía (`#filosofia`) con 3 principios, perfil (`#perfil`) con biografía y ticket/pase técnico, y contacto (`#contacto`) con reloj, tarjetas, copia de correo y formulario `mailto:`.
4. **Nueva estructura de `css/style.css`:** tokens de color y tipografía, header/dropdown, hero, ruta, manifiesto, marquee, tarjetas, ticket troquelado, tablero de contacto, formulario, footer, reveal y reglas responsive (1180 / 1060 / 900 / 760 / 560 px). Se incluye `prefers-reduced-motion`.
5. **Nueva estructura de `js/script.js`:** header al hacer scroll, menú móvil con cierre automático y Escape, scrollspy de 6 estaciones (nav + ruta), reveal con `IntersectionObserver`, filtros de proyectos con índice sincronizado, canvas con pausa fuera de pantalla, reloj de Lima, copia de correo con fallback y constructor de `mailto:`.
6. **Contenido conservado:** nombres, roles, estados, tecnologías y enlaces reales de los 6 proyectos; correo, GitHub y enlace genérico de Upwork; ubicación y especialidad. No se añadieron testimonios, premios ni métricas. El comentario `<!-- TODO: Reemplazar con URL exacta de perfil Upwork -->` se mantiene.
7. **Decisión de estructura:** el brief agrupa “Filosofía y Perfil”; se dividió en `#filosofia` (principios) y `#perfil` (biografía + ticket) para que el scrollspy y la barra de ruta tengan anclas limpias. El orden de contenido se conserva.
8. **Estado:** los tres archivos y la bitácora están modificados en el árbol de trabajo. **No se ha creado commit ni push en esta sesión.**

### 3 de diciembre de 2026 — Rediseño interactivo «recorrido 3D»

1. **Lectura del brief** `Agentes/Promts/DiseñoVisual.md` y del estado real del sitio (HTML/CSS/JS, `img/projects/placeholder.svg`). Se decidió reconstruir la experiencia completa en lugar de retocar el rediseño editorial anterior.
2. **Hero de identidad:** se eliminó el titular genérico «Los buenos juegos no surgen al azar» y el bloque manifiesto/ticker «Diferente. A propósito.». El hero abre con `PORTAFOLIO INTERACTIVO • LIMA, PERÚ`, el nombre **James Goñe** (apellido en ámbar), el subtítulo `Game Developer, Programador C# & Game / UI Designer` y una descripción de dos líneas sobre arquitectura modular en Unity.
3. **Preloader «Partida.»:** fondo `#08080A`, título ligero, barra fina dorada `#E5B567`, contador de porcentaje y las 5 estaciones antes de revelar la escena. Se resuelve solo, se elimina del DOM y respeta `prefers-reduced-motion` (sin animación, cierre inmediato).
4. **HUD split-flap:** tablero superior izquierdo con reloj real de Lima (`America/Lima`), indicador verde pulsante `● DISPONIBLE PARA PROYECTOS`, línea `DEV 01 • UNITY 6 / C# • ESTADO: LISTO`, especificaciones `ARQUITECTURA ↗ GAME DESIGN ↗ UI TOOLKIT ↗ AGENTES IA` y estación actual. La estación cambia con animación de caracteres tipo split-flap al hacer scroll.
5. **Escena 3D en Canvas 2D:** túnel/riel wireframe con proyección en perspectiva real, líneas ámbar y cian, suelo de rejilla, torres, puentes, mástiles, nodos de sistema, arcos y partículas flotantes. La cámara avanza y retrocede suavemente con el scroll y responde al puntero. El bucle se pausa con la pestaña oculta y se desactiva con `prefers-reduced-motion` (queda un fotograma estático).
6. **Ruta de 5 estaciones:** la barra fija inferior y el scrollspy pasan del esquema anterior de 6 estaciones (Inicio/Habilidades/Proyectos/Filosofía/Perfil/Contacto) a `01 INICIO · 02 HABILIDADES · 03 PROYECTOS · 04 ARQUITECTURA · 05 CONTACTO`. Filosofía y Perfil se integraron en `04 ARQUITECTURA` (principios + perfil + ticket técnico). La barra muestra relleno, marcador y contador sincronizados.
7. **Portadas únicas:** se reemplazó el `placeholder.svg` repetido por 6 SVG animados con CSS/SMIL interno (sin scripts): carretera en perspectiva y HUD de velocidad (The Angel of The Road), radar sonar y flota (Naval Warfare), espectro musical y carriles (RhythmPath), mapa topográfico táctico (Operación Éxodo), tablero isométrico y conexión UGS (Duelo de Gremios) y árbol de decisiones con ScriptableObjects (What If Perú). Cada `<img>` conserva un comentario para sustituirlo por un `.gif`/`.png` real.
8. **Contenido y enlaces:** roles, estados y URLs exactos de los 6 proyectos; correo `jamesgonelozano@gmail.com`; GitHub `https://github.com/ChemsLGDesu`; Upwork `https://www.upwork.com/freelancers/~0150d627432b9f35e4?mp_source=share`. Todos los enlaces externos usan `target="_blank" rel="noopener noreferrer"`. Duelo de Gremios indica código privado con demo bajo consulta.
9. **Adaptación de altura:** en portátiles (≤900 px de alto) el hero se compacta para que el CTA principal quede sobre el pliegue; la descripción usa dos líneas con `span` en lugar de `<br>` para no perder el espacio al pasar a una sola línea en móvil.
10. **Estado:** `index.html`, `css/style.css`, `js/script.js` y los 6 SVG nuevos están en el árbol de trabajo. **Sin commit ni push en esta sesión.**

### 3 de diciembre de 2026 — Ajustes finales: header, dropdown y escena fija

1. **Lectura del brief** `Agentes/Promts/DiseñoFinal.md` y revisión del estado real del recorrido 3D antes de tocar el código.
2. **Header limpio:** se eliminó por completo el bloque de marca del encabezado (monograma `JG` + `JAMES GOÑE / GAME DEVELOPER • C#`). `01 INICIO` queda como enlace plano, sin flecha ni dropdown. La navegación y los botones de la derecha (`● DISPONIBLE`, `SALTAR VIAJE ↓`) se reequilibraron sobre el espacio liberado.
3. **Dropdown de proyectos:** solo `03 PROYECTOS ▾` abre un menú con los nombres exactos `01 The Angel of The Road`, `02 Naval Warfare`, `03 RhythmPath`, `04 Operación Éxodo`, `05 Duelo de Gremios` y `06 ¿Y si...? Perú`. Funciona con hover en escritorio y con clic/teclado (`aria-expanded`, Escape, clic fuera) en todos los tamaños.
4. **Navegación directa a proyecto:** al elegir una entrada del dropdown se viaja suavemente a la estación `03`, se activa el filtro `TODOS` y se resalta/enfoca la tarjeta correspondiente dentro del panel con scroll interno.
5. **Escena fija 100vw × 100vh:** las cinco estaciones pasan a ser etapas de `100svh` con una capa `position: fixed` que ocupa el viewport. El scroll y la barra inferior controlan el avance; el canvas sigue dibujando el túnel wireframe detrás.
6. **Fade de viaje:** cuando la distancia normalizada a la estación más cercana supera `0.045`, se ocultan todas las capas de contenido (incluido el header) y solo quedan la escena wireframe y la barra de progreso. Al llegar, el contenido vuelve a aparecer con transición.
7. **Reparto alternado:** `01` texto/HUD a la izquierda y monumento a la derecha; `02` monumento a la izquierda y contenido a la derecha; `03` intro de proyectos a la izquierda y archivo con scroll interno a la derecha; `04` texto a la izquierda y monumento a la derecha; `05` monumento a la izquierda y tablero de contacto a la derecha.
8. **Paneles oscuros eliminados:** se retiraron las grandes superficies centradas de habilidades, arquitectura y contacto. El texto flota sobre la escena con sombra de legibilidad; solo el archivo de proyectos conserva un panel translúcido para su scroll interno.
9. **Proyectos y contacto:** el panel de proyectos muestra las 6 tarjetas en una columna con scroll propio y portadas visibles. El tablero de contacto reduce su fondo oscuro, mantiene tarjetas/enlaces reales y el footer se trasladó dentro de la estación `05` para que no tape el contenido al final del recorrido.
10. **Responsive:** por debajo de `900px` las estaciones pasan a una columna, los monumentos se ocultan, el contenido usa el scroll de la propia etapa y se conserva `scrollWidth === clientWidth`.
11. **Estado:** cambios en `index.html`, `css/style.css`, `js/script.js` y esta bitácora. **Sin commit ni push en esta sesión.**

### 3 de diciembre de 2026 — Entorno 3D por estaciones y fichas GDD

1. **Lectura del brief** `Agentes/Promts/Entorno3D.md` y revisión del recorrido existente antes de modificar la escena.
2. **Monumentos por estación:** se sustituyeron los marcos genéricos del canvas por cinco geometrías wireframe dibujadas con la misma proyección en perspectiva: portal de entrada a la derecha en `01`, conjunto de torres a la izquierda en `02`, puente central en `03`, cúpula a la derecha en `04` y faro a la izquierda en `05`. Cada una aparece con fundido según la distancia y responde al parallax del puntero.
3. **Fichas GDD:** cada tarjeta conserva `REPOSITORIO ↗` y añade `VER ESPECIFICACIONES / GDD →`; la portada y el título también abren la ficha. El dropdown de `03 PROYECTOS` enlaza directamente a la ficha correspondiente.
4. **Vista GDD:** overlay fijo con barra propia (`← VOLVER AL RECORRIDO`), fondo de rejilla técnica y documento desplazable. Incluye encabezado con número, estado, título, rol, stack y botón de repositorio, portada 16:9 y las cuatro secciones `01 // DE QUÉ TRATA`, `02 // MECÁNICAS PRINCIPALES`, `03 // JUGABILIDAD Y LOOP DE JUEGO` y `04 // ARQUITECTURA Y MI APORTE TÉCNICO`.
5. **Datos de las 6 fichas:** se redactó `PROJECT_GDD` con concepto, mecánicas, loop y aporte técnico para cada proyecto, reutilizando roles, estados, stacks y enlaces reales. Duelo de Gremios muestra `CÓDIGO PRIVADO · DEMO BAJO CONSULTA` con su arquitectura UGS.
6. **Ruta hash:** `#/proyecto/<slug>` abre la ficha (también en enlaces profundos), `Escape` y `← VOLVER` cierran, y el retorno lleva a la estación `03` sin recargar ni reiniciar el canvas. Se gestionan `popstate`, `hashchange`, bloqueo de scroll, `inert` del contenido de fondo, trampa de foco y restauración del foco al disparador.
7. **Responsive:** por debajo de `900px` el documento pasa a una columna, la barra compacta sus etiquetas y el ancho se mantiene en `scrollWidth === clientWidth`; las portadas SVG se muestran completas en el visor 16:9.
8. **Estado:** cambios en `index.html`, `css/style.css`, `js/script.js`, los 6 SVG y esta bitácora. **Sin commit ni push en esta sesión.**

### 3 de diciembre de 2026 — Ajustes de logos, botones y navegación

1. **Lectura del brief** `Agentes/Promts/Prompt_Ajustes_Logos_Y_Bugs.md` y medición previa del HUD, el panel de proyectos y las tarjetas antes de tocar estilos.
2. **HUD bajo el header:** se reforzó el `padding-top` del hero (`calc(var(--header-h) + clamp(28px, 4vh, 42px))`) y un ajuste móvil equivalente. El panel `01 INICIO` queda completamente debajo del header fijo en `1440×900`, `1440×805`, `1024×768` y `390×844`.
3. **Navegación dirigida:** se añadió el estado `isProgrammaticTravel` con `targetStationIndex` en `js/script.js`. Header, barra inferior de estaciones, `SALTAR VIAJE` y enlaces internos viajan con `travelToStation()`; el hash (`#/inicio`, `#/proyectos`, etc.) solo se actualiza al llegar, y la rueda/touch cancelan el viaje. Se eliminó el desvío que hacía terminar `01 INICIO` o `05 CONTACTO` en `03 PROYECTOS`.
4. **Estación 03:** el índice de los 6 juegos subió a `14px` con más aire vertical y color de mayor contraste. La portada de la tarjeta pasó a un banner `2.6 / 1` y el cuerpo redujo gaps y padding; la tarjeta completa mide `483px` y cabe en el scroller (`622px` a 900, `533px` a 805). Al pulsar un ítem del índice la tarjeta queda a `gap 0` del inicio del scroller, incluida la última, sin ocultar la cabecera del panel (se añade un colchón final calculado).
5. **Botones de tarjeta:** `VER ESPECIFICACIONES / GDD →` usa `13px`, padding `10px 16px` y jerarquía dorada. Se añadió `REPOSITORIO ↗` con el icono SVG oficial de GitHub; Duelo de Gremios muestra `CÓDIGO PRIVADO` con candado. También se agrandaron `ROL`, `ESTADO`, `REPO` y la descripción de cada tarjeta.
6. **Logos reales:** los 6 emblemas `.webp` se muestran a `54px` sobre la esquina inferior izquierda de la portada, con fondo `#0D0E12`, borde dorado sutil y esquinas redondeadas. En la ficha GDD aparecen a `96px` junto al título, conservando la portada SVG 16:9 debajo. Se usaron los nombres reales: `Logotipo_TheAngelsOfTheRoad.webp`, `Naval_Warfare.webp`, `RhythmPath.webp`, `Operación_Éxodo.webp`, `Duelo_De_Gremios.webp` y `Logotipo_WhatIfPeru.webp`.
7. **Estado:** cambios en `index.html`, `css/style.css`, `js/script.js` y esta bitácora; los 6 `.webp` quedan como archivos nuevos. **Sin commit ni push en esta sesión.**

### 16 de diciembre de 2026 — Gameplay en video y GDD de The Angel of The Road

1. **Regla de nombre:** se mantiene siempre el nombre original en inglés **The Angel of The Road** en tarjetas, fichas, metadatos y esta bitácora; no se traduce al español.
2. **Activo de video:** se renombró la carpeta `Video` a `video` (minúsculas para GitHub Pages) y se extrajo el tramo `00:00:34`–`00:00:43` sin audio, escalado a `1280×656` y optimizado en H.264 dentro de `video/the-angel-of-the-road.mp4` (`630,435` bytes ≈ `0.60 MB`). Se eliminó el original pesado `GamePlay.mp4`.
3. **Tarjeta 03 PROYECTOS:** la portada estática de The Angel of The Road se sustituyó por el `<video class="project-media__video">` en bucle, silenciado, `playsinline`, con `poster="img/projects/angel-of-the-road.svg"`. El logotipo se conserva superpuesto en la esquina inferior izquierda sin cubrir el centro del gameplay.
4. **Logotipo:** se renombró `img/projects/Logotipo_TheAngelsOfTheRoad.webp` a `img/projects/Logotipo_TheAngelOfTheRoad.webp` (ruta solicitada exacta) y se actualizaron las referencias en `index.html` y `js/script.js`.
5. **Estilos de video:** en `css/style.css` se añadió `.project-media__video` con `width: 100%; height: 100%; object-fit: cover; display: block;` y se compartió el ajuste para `.gdd__video` dentro del visor 16:9 de la ficha GDD.
6. **Reproducción accesible:** en `js/script.js` se añadió `applyVideoMotionPolicy()`, que escucha `prefers-reduced-motion`: con movimiento reducido pausa los videos, los reinicia y retira `autoplay`; al desactivarse, reanuda la reproducción. También pausa el video del GDD al cerrar la ficha.
7. **Visor GDD:** la ficha de The Angel of The Road usa el video como pantalla principal 16:9 (`autoplay loop muted playsinline` + póster SVG), conservando el logotipo en la cabecera, el botón al repositorio `https://github.com/ChemsLGDesu/TheAngelOfTheRoad` y las cuatro secciones actualizadas.
8. **Contenido GDD de The Angel of The Road:**
   - **01 // De qué trata:** juego 2D en pixel art donde encarnas a un ángel guardián que protege a Luna, niña sonámbula, por los pasillos de una mansión llena de peligros, evitando que tropiece o despierte antes de llegar a la meta.
   - **02 // Mecánicas principales:** despeje de obstáculos en tiempo real arrastrando objetos con el ratón (patitos de hule, sillones rojos pesados), invocación de nubes puente sobre vacíos del piso y apertura de puertas cerradas que bloquean el paso.
   - **03 // Jugabilidad y loop de juego:** avance continuo automático de Luna contra reloj (temporizador circular en el HUD), gestión del Medidor de Despertar (barra superior izquierda con retrato reactivo) y progreso por niveles hasta la bandera de meta.
   - **04 // Mi aporte (Game Designer & UI Designer):** diseño del loop de interacción con ratón, curva de dificultad combinando obstáculos por tramo, tutorial visual integrado en el escenario (flechas e íconos contextuales de clic) y diseño completo de la interfaz HUD en pixel art.
9. **Estado:** cambios en `index.html`, `css/style.css`, `js/script.js`, `video/the-angel-of-the-road.mp4`, el logotipo renombrado y esta bitácora. **Sin commit ni push en esta sesión.**

### 16 de diciembre de 2026 — Encuadre completo 16:9 del gameplay de The Angel of The Road

1. **Visor principal del GDD:** `.gdd__cover` ahora usa `aspect-ratio: 16 / 9; width: 100%; height: auto; max-height: 70vh; background: #08080A;`. `.gdd__video` pasó a `width: 100%; height: 100%; object-fit: contain; display: block;` para mostrar el cuadro completo del gameplay sin recortar el HUD superior ni los bordes laterales.
2. **Tarjeta de 03 PROYECTOS:** `.project__media` pasó de `2.6 / 1` a `aspect-ratio: 16 / 9; width: 100%; height: auto; background: #08080A;` y `.project-media__video` usa `object-fit: contain` con `width: 100%; height: 100%`.
3. **Ajuste compacto de tarjetas:** en el media query de portátiles (`min-width: 1061px` y `max-height: 900px`) se compactaron paddings, gaps, tipografía de botones/tags/especificaciones, cabecera del panel y padding del visor para que la tarjeta completa (portada 16:9 incluida) siga cabiendo dentro del scroller sin cortarse por abajo.
4. **Estado:** cambios en `css/style.css` y esta bitácora. **Sin commit ni push en esta sesión.**

### 16 de diciembre de 2026 — Corrección definitiva de encuadre de `<video>`

1. **Inventario de videos:** hay exactamente dos `<video>` en el proyecto: `video.project-media__video` dentro de `a.project__media` en `index.html` (tarjeta de The Angel of The Road) y `video.gdd__video` dentro de `figure.gdd__cover` generado por `renderGDD()` en `js/script.js` (visor GDD).
2. **Regla definitiva al final de `css/style.css`:** se agregó el bloque con prioridad final para `.project-media video`, `.project-media__video`, `.gdd-media video`, `.gdd-viewer video` y `video`:
   `width: 100% !important; height: auto !important; max-height: 75vh; object-fit: contain !important; display: block; background: #08080A;`
   La regla global `video` cubre también `.gdd__video` y cualquier video futuro dentro de proyectos/GDD.
3. **Resultado:** ambos videos adoptan `object-fit: contain` y `height: auto`, por lo que el cuadro se muestra completo sin recortar el HUD superior ni los botones de los bordes.
4. **Estado:** cambio en `css/style.css` (al final del archivo) y esta bitácora. **Sin commit ni push en esta sesión.**

---

## 4. Estado de los proyectos

| # | Proyecto | Rol | Estado actual | Enlace |
|---|---|---|---|---|
| 01 | The Angel of The Road | Game Designer & UI Designer | Completado | https://github.com/ChemsLGDesu/TheAngelOfTheRoad |
| 02 | Naval Warfare | Programador & Game Developer | Completado | https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF |
| 03 | RhythmPath | Creador & Programador C# | En desarrollo | https://github.com/ChemsLGDesu/RhythmPath |
| 04 | Operación Éxodo | Contribuidor / Game Developer | Completado | https://github.com/Diego27SEN/OPERACIONEXODO |
| 05 | Duelo de Gremios | Creador & Game Developer | En desarrollo | Código privado · demo bajo consulta |
| 06 | What If Perú — Aventura Narrativa Histórica | Game Designer & UI Developer | Completado | https://github.com/juanperalta-wq/what-if |

**Tecnologías de Duelo de Gremios:** Unity, UGS, Cloud Save, Matchmaker, UI Toolkit.
**What If Perú:** árboles de decisión con ScriptableObjects y UI Toolkit (Guerra del Pacífico).

> Actualización 3 dic 2026: la tabla refleja los roles y enlaces exactos confirmados por el brief de rediseño interactivo: **4 completados + 2 en desarrollo**.

---

## 5. Verificación realizada

- `node --check js/script.js` → **OK**.
- Validador Python (`validate_portfolio.py`):
  - Errores de anidado HTML: **ninguno**.
  - Tags sin cerrar: **ninguno**.
  - IDs duplicados: **ninguno**.
  - Referencias locales faltantes: **ninguna**.
  - Llaves CSS: **199 abre / 199 cierra**.
  - Filtros: `all`, `done`, `wip`.
  - Estados: **4 completados, 2 en desarrollo**.
- Servidor local: `/`, CSS, JS y SVG responden **HTTP 200**.
- Pruebas con Chrome DevTools Protocol:
  - Sin overflow horizontal: `scrollWidth == clientWidth` en **390px** y **1440px**.
  - Scrollspy correcto en Inicio, Habilidades, Proyectos y Contacto (scroll manual, anclas y final de página).
  - Menú móvil: `aria-expanded="true"`, panel visible y opaco, sin desborde.
  - Filtros: **6** en Todos, **4** en Completados, **2** en En desarrollo.

### Verificación del rediseño (3 dic 2026)

- `node --check js/script.js` → **OK**.
- Chrome DevTools Protocol, sin overflow horizontal: `scrollWidth === clientWidth` en **390, 768, 1024 y 1440 px**.
- **33 IDs únicos**, **0 anclas rotas**, **9 referencias locales** existentes, **6 imágenes** con `alt`, **320 llaves CSS** balanceadas.
- Filtros: **6 / 4 / 2**; índice lateral sincronizado.
- Menú móvil: panel sólido `#09090B`, `aria-expanded` correcto y cierre automático al pulsar un enlace.
- Dropdown de habilidades: visible al hover, 6 enlaces con destino válido.
- Sin errores de consola ni excepciones. `placeholder.svg` carga correctamente; las capturas reales siguen pendientes.

### Verificación del rediseño interactivo (3 dic 2026)

- `node --check js/script.js` → **OK**.
- Chrome DevTools Protocol (headless) con `file://`, consola y excepciones capturadas: **0 errores**.
- Sin overflow horizontal: `scrollWidth === clientWidth` en **390 px** (móvil) y **1424 px** (ventana de 1440, sin desbordes detectados por elemento).
- **6 proyectos**, **5 nodos de ruta**, **6 portadas** con `naturalWidth = 600` y preloader retirado del DOM tras la carga.
- Filtros: **6** Todos, **4** Completados, **2** En desarrollo.
- Scroll hasta el final: HUD `05 · CONTACTO`, contador `05 / 05`, relleno de ruta `100%`.
- `prefers-reduced-motion`: preloader instantáneo, canvas en fotograma estático, navegación normal y sin errores.
- Los 6 SVG se validaron como XML correcto (`[xml]` de PowerShell).
- Hero compactado en alturas ≤900 px: CTA y pie visibles sin solaparse con la barra de ruta.
- Se retiraron los badges superpuestos (número de proyecto y aviso de código privado) para evitar colisiones con el arte de las portadas; el aviso de Duelo de Gremios se movió al texto de la tarjeta.

### Verificación de los ajustes finales (3 dic 2026)

- `node --check js/script.js` → **OK**.
- Chrome DevTools Protocol (headless, `file://`), consola y excepciones capturadas: **0 errores** en escritorio y móvil.
- Sin overflow horizontal: `scrollWidth === clientWidth` en **1440×805** (`1424/1424`), **1024×768** (`1024/1024`) y **390×844** (`390/390`).
- En **1024×768** se añadió un ajuste intermedio (901–1060 px) para que el HUD del hero no quede bajo el header y el tablero de contacto use una sola columna legible.
- Estaciones: `01` a `05` activan su etapa fija al llegar; en el punto medio entre estaciones `is-traveling` oculta todo el contenido y deja solo canvas + barra de ruta.
- Dropdown: abre con `aria-expanded="true"` y `visibility: visible`; clic en `04 Operación Éxodo` lleva a `03`, deja el filtro en `TODOS`, resalta la tarjeta y desplaza el panel interno (`scrollTop ≈ 1885`).
- Móvil: el menú abre el dropdown anidado y el clic en `05 Duelo de Gremios` centra la tarjeta dentro del scroll de la etapa.
- Footer integrado en la estación `05`: no aparece superpuesto al final del scroll de página.
- Enlaces internos `#project-01…06` y las 6 portadas SVG existen; los enlaces externos conservan `target="_blank" rel="noopener noreferrer"`.

### Verificación del entorno 3D y GDD (3 dic 2026)

- `node --check js/script.js` → **OK**; CSS con **529 llaves** abre/cierra balanceadas.
- Chrome DevTools Protocol (headless, `file://`), consola y excepciones: **0 errores** en escritorio, tablet y móvil.
- Sin overflow horizontal: `scrollWidth === clientWidth` en **1440×900** (`1440/1440`), **1024×768** (`1024/1024`) y **390×844** (`390/390`).
- Las 5 estaciones activan su etapa fija y el estado de viaje oculta el contenido entre estaciones; el HUD de ruta avanza `0% → 25% → 50% → 75% → 100%`.
- **6 botones GDD** y **6 portadas** abren su ficha; títulos también son enlaces `#/proyecto/<slug>`.
- Ficha `01`: hash `#/proyecto/angel-of-the-road`, 4 secciones, portada SVG y repositorio correcto; cierre con `← VOLVER` devuelve `#proyectos` y la estación `03` sin recargar.
- Dropdown: `04 Operación Éxodo` abre su GDD directamente y cierra el menú (`aria-expanded="false"`, `visibility: hidden`).
- `Escape` cierra la ficha; enlace profundo a `#/proyecto/rhythm-path` abre la ficha con la estación `03` ya posicionada; `history.back()` regresa sin recargar.
- Móvil `390×844`: ficha `05 Duelo de Gremios` abre con el aviso de código privado, 4 secciones y ancho de documento igual al viewport.
- `prefers-reduced-motion`: la ficha abre igual y sin errores.
- Capturas revisadas: `l-desktop-inicio/proyectos/arquitectura/contacto/travel`, `k-desktop-gdd-01/04`, `k-desktop-gdd-deeplink`, `k-mobile-gdd-05`, `m-mobile-inicio/proyectos/contacto`, `m-tablet-gdd` y `m-reduced-gdd`.

### Verificación de logos, botones y navegación (3 dic 2026)

- `node --check js/script.js` → **OK**; CSS con **549 llaves** abre/cierra balanceadas.
- Chrome DevTools Protocol (headless, `file://`), consola y excepciones: **0 errores** en escritorio, tablet y móvil.
- HUD `01 INICIO` completamente debajo del header fijo: `1440×900` (top `160` vs header `75`), `1440×805` (`113` vs `75`), `1024×768` (`95` vs `67`) y `390×844` (`90` vs `67`).
- Navegación directa verificada: `01 → 05`, `05 → 01`, barra inferior y `SALTAR VIAJE` llegan a la estación correcta; a los `300ms` el hash sigue vacío y solo cambia al llegar (`#/contacto`, `#/inicio`, `#/proyectos`). Enlaces profundos (`#/contacto`) y `history.back()` también funcionan.
- Estación 03: los 6 ítems del índice alinean su tarjeta a `gap 0` del scroller, con la cabecera del panel visible. Tarjeta completa `483px` dentro de `622px` (1440×900) y `533px` (1440×805); también cabe en `1366×768`, `1280×720` y `1024×768`.
- Los 6 emblemas `.webp` cargan con `naturalWidth > 0` (Angel `40×50`, Naval/RhythmPath/WhatIf `2048×2048`, Éxodo/Duelo `1254×1254`), tanto en tarjetas como en las fichas GDD.
- Botones: `VER ESPECIFICACIONES / GDD` a `13px` y `10px 16px`; `REPOSITORIO ↗` con icono GitHub; Duelo muestra `CÓDIGO PRIVADO` con candado y su ficha conserva `CÓDIGO PRIVADO · DEMO BAJO CONSULTA`.
- Sin overflow horizontal: `scrollWidth === clientWidth` en **1440×900**, **1440×805**, **1024×768**, **390×844** y en las fichas GDD.
- Las 6 fichas mantienen `hash`, 4 secciones, portada SVG, logo junto al título y botón de repositorio o aviso privado.

### Verificación del video y GDD de The Angel of The Road (16 dic 2026)

- `node --check js/script.js` → **OK**; CSS con **550 llaves** abre/cierra balanceadas.
- `video/the-angel-of-the-road.mp4`: **HTTP 200** en petición directa (`Content-Type: video/mp4`, `630,435` bytes), con carga en navegador vía `Range` (`206 Partial Content`) y sin errores de decodificación (`videoWidth 1280`, `videoHeight 656`, `readyState 4`).
- Chrome DevTools Protocol (headless) en **1440×900**:
  - `scrollWidth === clientWidth` (`1425/1425` en recorrido y `1440/1440` con GDD abierto).
  - Video de tarjeta y video GDD cargan, están silenciados, en bucle y reproduciéndose (`paused: false`).
  - Sin errores de consola, excepciones ni entradas de log.
  - Ficha `#/proyecto/angel-of-the-road`: 4 secciones con el contenido real, visor 16:9 (`1056×594`, ratio `1.778`), logotipo cargado (`40×50`) y enlace de repositorio correcto.
- Chrome DevTools Protocol (headless) en **390×844**:
  - `scrollWidth === clientWidth` (`390/390`) en recorrido y dentro del documento GDD (`390/390`).
  - Visor GDD `354×199` dentro del viewport (`left 18`, `right 372`, `vw 390`), sin desborde horizontal.
- `prefers-reduced-motion: reduce`: el video de la tarjeta y el del GDD quedan pausados (`paused: true`) y sin atributo `autoplay`; sin errores de consola.
- Logotipo `img/projects/Logotipo_TheAngelOfTheRoad.webp` y póster `img/projects/angel-of-the-road.svg` responden **HTTP 200**. No se modificó el HTML fuera de la tarjeta/activos indicados ni se tradujo el nombre del juego.

### Verificación del encuadre 16:9 (16 dic 2026)

- `node --check js/script.js` → **OK**; CSS con **562 llaves** abre/cierra balanceadas.
- **1440×900:** `.project__media` mide `624.88×351.48` (ratio `1.78`, `16/9`) y el video usa `object-fit: contain`; el cuadro íntegro de `1280×656` se dibuja dentro del área visible (`624.88×320.25`) sin recortes. La tarjeta completa (`547.77px`) cabe dentro del scroller (`652px`, `cardVisibleFully: true`).
- **1440×805:** la tarjeta compacta (`547.77px`) cabe completa dentro del visor (`563px`, `cardVisibleFully: true`) sin cortar la parte inferior.
- **GDD a 1440×900:** `.gdd__cover` mide `1056×594` (ratio `1.78`, `16/9`, `max-height: 70vh`), el video `object-fit: contain` muestra el cuadro completo (`1054×540.18`) sin recortar HUD ni bordes.
- **390×844:** tarjeta `314×176.63` (`16/9`) con video `contain` (`314×160.93` visible completo); GDD `354×199.13` (`16/9`) con video `contain` (`352×180.4`). `scrollWidth === clientWidth` (`390/390`) y documento GDD `390/390`, sin desborde horizontal.
- Sin errores de consola, excepciones ni logs en ninguna de las vistas comprobadas. Logotipo y botón de repositorio intactos.

### Verificación de la regla definitiva de video (16 dic 2026)

- CSS con **563 llaves** abre/cierra balanceadas; `node --check js/script.js` → **OK**.
- **1440×900:** tarjeta `.project__media` `640.88×360.48` (`16/9`) y video `640.88×328.44` con relación intrínseca `1280/656` completa (`object-fit: contain`, sin recorte); tarjeta completa (`547.77px`) dentro del scroller (`652px`, `cardVisibleFully: true`).
- **1440×805:** tarjeta completa (`547.77px`) dentro del visor (`563px`, `cardVisibleFully: true`).
- **GDD a 1440×900:** `.gdd__cover` `1056×594` (`16/9`) y video `1054×540.17` completo con `object-fit: contain`, sin recortar HUD superior ni botones laterales.
- **390×844:** tarjeta `314×176.63` con video `314×160.92`; GDD `354×199.13` con video `352×180.39`; ambos `contain` y sin desborde horizontal (`390/390`).
- Sin errores de consola, excepciones ni logs.

> Nota de Git: el commit `a34c8f1` ("Portafolio Creado", 5 nov 2026 15:42) contiene el sitio nuevo y ya está en `origin/Principal`. `main` sigue con el portafolio viejo (`93c45bf`).

---

## 6. Archivos actuales

```text
ChemsLGDesu.github.io/
├── .nojekyll
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── favicon.svg
│   └── projects/
│       ├── angel-of-the-road.svg
│       ├── naval-warfare.svg
│       ├── rhythm-path.svg
│       ├── operacion-exodo.svg
│       ├── duelo-de-gremios.svg
│       ├── what-if-peru.svg
│       ├── Logotipo_TheAngelOfTheRoad.webp
│       ├── Naval_Warfare.webp
│       ├── RhythmPath.webp
│       ├── Operación_Éxodo.webp
│       ├── Duelo_De_Gremios.webp
│       └── Logotipo_WhatIfPeru.webp
├── video/
│   └── the-angel-of-the-road.mp4
└── Agentes/
    ├── Cerebro/
    │   └── Bitacora_Portafolio.md   ← este archivo
    └── Promts/
        ├── Entorno3D.md
        ├── DiseñoFinal.md
        └── Prompt_Ajustes_Logos_Y_Bugs.md
```

---

## 7. Pendientes / por confirmar

1. **Commit y push** de los ajustes finales (hoy todo está sin commitear) y **desplegar con GitHub Actions** (ver sección 8).
2. **Capturas reales** de los proyectos: los 6 emblemas `.webp` ya están integrados; las portadas de las tarjetas siguen siendo los 6 SVG animados, listos para sustituirse por `.gif`/`.png` reales sin tocar el layout.
3. Revisar los textos de las 6 fichas GDD y de cada proyecto para que coincidan exactamente con el portafolio deseado; los datos viven en `PROJECT_GDD` (`js/script.js`).
4. Opcional: añadir capturas o video del recorrido final a la documentación.
5. Comprobar en el dominio publicado que los enlaces profundos `#/proyecto/<slug>` abren la ficha correcta (GitHub Pages sirve el mismo `index.html`).

---

## 8. Publicación en GitHub Pages

**Estado:** el repositorio ya se llama `ChemsLGDesu.github.io` (sitio de usuario, URL raíz) y Pages está enlazado, pero aún **no hay un despliegue activo**: la URL devuelve 404. Se agregó el workflow `.github/workflows/deploy.yml` para desplegar con GitHub Actions.

**Repositorio:**
- URL: https://github.com/ChemsLGDesu/ChemsLGDesu.github.io
- Remoto: https://github.com/ChemsLGDesu/ChemsLGDesu.github.io.git
- Es un **fork** de `KurusuDes/KurusuDes.github.io`; `main` conserva el portafolio viejo de Juan Neyra.
- Rama con el sitio nuevo: `Principal` (commit `06cb646`, ya subido).
- Rama por defecto: `main` (portafolio viejo, `93c45bf`).
- Workflow nuevo: `.github/workflows/deploy.yml` (se dispara en `main` y con `workflow_dispatch`).

**URL final:** https://chemslgdesu.github.io/ (sitio de usuario, sin subcarpeta).

No se usa `/#/`: es una página estática sin router. Los enlaces internos son anclas normales (`#proyectos`, `#contacto`).

**Pasos:**
1. Commitear el workflow y llevar `Principal` a `main` (merge fast-forward) o cambiar el trigger del workflow a `Principal`. **Ojo:** `main` todavía tiene el portafolio viejo.
2. Abrir https://github.com/ChemsLGDesu/ChemsLGDesu.github.io/settings/pages
3. En "Build and deployment" → Source: **GitHub Actions** (no "Deploy from a branch").
4. En la pestaña **Actions**, si aparece el aviso de fork, habilitar los workflows ("I understand my workflows, go ahead and enable them").
5. Entrar a "Deploy static site to GitHub Pages" → **Run workflow** (o hacer push a `main`).
6. Esperar los jobs `build` y `deploy`; la URL se publica en el entorno `github-pages`.

**Si falla:** revisar los logs del workflow, que `main` tenga el contenido nuevo y que Pages esté en Source = GitHub Actions. Si el fork impide publicar, crear un repositorio nuevo (no fork) con el contenido de `Principal`.

---

## 9. Cómo previsualizar

Servidor local (Python de Inkscape):

```powershell
& "C:\Program Files\Inkscape\bin\python.exe" -m http.server 8123 --bind 127.0.0.1 --directory "C:\Users\James\Videos\TECSUP\GitHubDesktop\ChemsLGDesu.github.io"
```

- **Link local:** http://127.0.0.1:8123/
- También funciona abriendo directamente `index.html` en el navegador.

Validar de nuevo:

```powershell
node --check js/script.js
# Abrir index.html en Chrome y revisar consola; el sitio no tiene dependencias externas.
```

---

## 10. Para la próxima sesión

1. Leer esta bitácora antes de tocar código.
2. Revisar la lista de pendientes de la sección 7.
3. Si se agregan capturas: guardarlas en `img/projects/` y actualizar los `<img>` de `index.html`.
4. Si se edita una ficha GDD: actualizar `PROJECT_GDD` en `js/script.js` y mantener las cuatro secciones y la ruta `#/proyecto/<slug>`.
5. Registrar aquí cada cambio nuevo con su fecha, para no perder el hilo.
