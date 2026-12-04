# Prompt de Actualización y Rediseño Interactivo — Portafolio James Goñe

Lee primero `Agentes/Cerebro/Bitacora_Portafolio.md` e inspecciona los archivos actuales (`index.html`, `css/style.css`, `js/script.js`).

El rediseño anterior quedó como una landing page vertical estática tradicional. Necesito transformarlo en una **experiencia interactiva estilo estudio de videojuegos / viaje en riel 3D controlado por el scroll** (inspirado en el recorrido WebGL de *EightyThree Design*), con mucha más vida, identidad de **Game Developer & UI Designer** y cero apariencia de plantilla genérica.

---

## 1. Cambios clave que debes aplicar (Correcciones directas)

1. **Eliminar frases genéricas de agencia web:**
   - Quita por completo el titular *"Los buenos juegos no surgen al azar"* y también el bloque estático de *"Diferente. A propósito."* con el ticker repetitivo.
   - En el **Hero**, el protagonismo debe ser mi **identidad directa**:
     - Etiqueta superior: `PORTAFOLIO INTERACTIVO • LIMA, PERÚ`
     - Titular principal grande: **James Goñe** (con acento dorado en el apellido o detalle técnico).
     - Cargo directo debajo: **Game Developer, Programador C# & Game / UI Designer**.
     - Breve descripción de 2 líneas sobre arquitectura modular en Unity, sistemas escalables e interfaces limpias.

2. **Pantalla de Apertura / Preloader ("Partida."):**
   - Al cargar la página, muestra una transición rápida e inmersiva sobre fondo `#08080A` con el título ligero **"Partida."** (o **"Iniciando Motor."**), una barra de progreso fina en dorado (`#E5B567`) y las estaciones de la ruta debajo antes de revelar la escena principal.

3. **Tablero HUD estilo Estación / Motor de Juego (Split-Flap Board) en el Hero:**
   - En la parte superior izquierda del Hero, incluye un **tablero digital técnico con animación de letras giratorias (split-flap)** al cargar y cambiar de sección, mostrando:
     - Hora actual en vivo (Lima, Perú) + indicador verde pulsante `● DISPONIBLE PARA PROYECTOS`.
     - Código de ruta / versión: `DEV 01 • UNITY 6 / C# • ESTADO: LISTO`.
     - Resumen de especialidades en formato HUD: `ARQUITECTURA ↗ GAME DESIGN ↗ UI TOOLKIT ↗ AGENTES IA`.

4. **Recorrido 3D en Wireframe controlado por el Scroll (El corazón de la página):**
   - No dejes el canvas como un fondo estático plano. Construye en **Three.js (vía CDN ligero)** o **Canvas 2D con proyección perspectiva 3D real** un **túnel / riel arquitectónico wireframe** en líneas finas doradas (`#E5B567`) y azul cian tenue (`#38BDF8`) con partículas flotantes luminosas y estructuras geométricas tipo niveles/escenarios de videojuego (torres, puentes, grillas de terreno, nodos de sistema).
   - **Control por Scroll:** Al hacer scroll con la rueda del ratón (o arrastrar/hacer clic en la barra inferior), la cámara 3D **avanza o retrocede suavemente** a través de 5 estaciones/hitos en el espacio 3D, sincronizada con la **barra de progreso inferior fija** (`01 INICIO` → `02 HABILIDADES` → `03 PROYECTOS` → `04 ARQUITECTURA` → `05 CONTACTO`).
   - En el header superior derecho, incluye un botón `SALTAR VIAJE ↓` para ir directo al índice de proyectos o contacto si el usuario quiere navegar rápido.

5. **Portadas con Vida y Personalidad de Videojuego (Adiós al SVG genérico repetido):**
   - Actualmente las 6 tarjetas usan exactamente el mismo círculo/retícula SVG (`placeholder.svg`), lo cual se ve vacío y repetitivo.
   - Crea **6 visuales SVG/Canvas animados y únicos** (uno por cada proyecto, respetando su temática) mientras subo mis GIFs reales:
     1. **The Angel of The Road:** Horizonte de carretera en perspectiva wireframe con estela luminosa dorada y HUD de velocidad.
     2. **Naval Warfare:** Radar sonar naval animado con barrido circular, coordenadas y silueta de flota en malla táctica.
     3. **RhythmPath:** Espectro de ondas musicales reactivas, carriles de ritmo y pulsos sincronizados por BPM.
     4. **Operación Éxodo:** Mapa táctico topográfico con rutas de extracción, marcadores de objetivo y telemetría.
     5. **Duelo de Gremios:** Tablero táctico 2D isométrico/cuadriculado con nodos de turno y conexión cloud.
     6. **What If Perú (Aventura Narrativa Histórica):** Árbol de nodos de decisión ramificado e interactivo con conexiones luminosas estilo ScriptableObjects.
   - Mantén la estructura limpia preparada para que cuando coloque un `.gif` o `.png` en `img/projects/`, reemplace fácilmente el arte generado.

---

## 2. Datos, Enlaces y Proyectos Actualizados (Obligatorio)

Verifica y actualiza todos los enlaces del sitio con esta información exacta:

- **Nombre completo:** James Deyvi Goñe Lozano
- **Correo:** `jamesgonelozano@gmail.com`
- **GitHub:** `https://github.com/ChemsLGDesu`
- **Upwork (ACTUALIZAR ENLACE):** `https://www.upwork.com/freelancers/~0150d627432b9f35e4?mp_source=share`

### Lista exacta de los 6 Proyectos:

1. **The Angel of The Road**
   - **Rol:** Game Designer & UI Designer
   - **Estado:** Completado
   - **Repositorio:** `https://github.com/ChemsLGDesu/TheAngelOfTheRoad`

2. **Naval Warfare**
   - **Rol:** Programador & Game Developer
   - **Estado:** Completado
   - **Repositorio:** `https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF`

3. **RhythmPath**
   - **Rol:** Creador & Programador C#
   - **Estado:** En desarrollo
   - **Descripción:** Videojuego de ritmo musical en Unity 6 enfocado en sincronización precisa de audio, sistemas modulares y feedback visual limpio en UI.
   - **Repositorio (VERIFICAR RUTA EXACTA):** `https://github.com/ChemsLGDesu/RhythmPath`

4. **Operación Éxodo**
   - **Rol:** Contribuidor / Game Developer
   - **Estado:** Completado
   - **Repositorio:** `https://github.com/Diego27SEN/OPERACIONEXODO`

5. **Duelo de Gremios**
   - **Rol:** Creador & Game Developer
   - **Estado:** En desarrollo
   - **Tecnologías:** Unity, Unity Gaming Services (Cloud Save, Matchmaker), UI Toolkit.
   - **Repositorio:** Código privado / Demo bajo consulta

6. **What If Perú (Aventura Narrativa Histórica)**
   - **Rol:** Game Designer & UI Developer
   - **Estado:** Completado
   - **Descripción:** Aventura narrativa sobre la Guerra del Pacífico construida con árboles de decisión en ScriptableObjects e interfaces en UI Toolkit.
   - **Repositorio (ACTUALIZAR — YA NO ES PRIVADO):** `https://github.com/juanperalta-wq/what-if`

---

## 3. Verificación y Bitácora

- Asegúrate de que todos los enlaces externos tengan `target="_blank" rel="noopener noreferrer"`.
- Respeta `prefers-reduced-motion` (si el usuario tiene movimiento reducido, desactiva el desplazamiento automático del riel 3D y deja navegación fluida estándar).
- Comprueba que no exista overflow horizontal en móvil (`390px`) ni escritorio (`1440px`) y que no haya errores en consola.
- Al finalizar, actualiza `Agentes/Cerebro/Bitacora_Portafolio.md` registrando esta actualización con la fecha de hoy.