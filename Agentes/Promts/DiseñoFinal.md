# Ajuste de Navegación Espacial 3D y Header — Portafolio James Goñe

Lee `Agentes/Cerebro/Bitacora_Portafolio.md` e inspecciona `index.html`, `css/style.css` y `js/script.js`.
Mantén intacta la estética actual (paleta `#08080A` y dorado `#E5B567`, tipografía, preloader `Partida.`, ilustraciones SVG de cada proyecto, datos reales, enlaces de GitHub y Upwork), pero realiza **tres ajustes estructurales y de comportamiento**:

---

## 1. Limpieza del Header: Quitar el Logo Izquierdo (`JG / JAMES GOÑE`)

- **Elimina por completo** el bloque de marca/logo de la esquina superior izquierda del header (el ícono cuadrado `JG` y el texto `JAMES GOÑE / GAME DEVELOPER • C#`).
- **Deja intacto `01 INICIO`** en la barra de navegación (sin flecha ni desplegable).
- Reacomoda el header para que la navegación numerada (`01 INICIO`, `02 HABILIDADES`, `03 PROYECTOS ▾`, `04 ARQUITECTURA`, `05 CONTACTO`) y los botones de la derecha (`● DISPONIBLE`, `SALTAR VIAJE ↓`) queden limpios y bien equilibrados.

---

## 2. Menú Desplegable Exclusivo en `03 PROYECTOS ▾`

- Agrega un menú desplegable (`hover` y `click` accesible) **únicamente en `03 PROYECTOS ▾`** dentro de la barra superior.
- Al abrir `03 PROYECTOS ▾`, debe mostrar la lista numerada con los **nombres exactos de los 6 proyectos**:
  1. `01` — **The Angel of The Road**
  2. `02` — **Naval Warfare**
  3. `03` — **RhythmPath**
  4. `04` — **Operación Éxodo**
  5. `05` — **Duelo de Gremios**
  6. `06` — **¿Y si...? Perú**
- Al hacer clic en cualquiera de los 6 proyectos del desplegable:
  - La página debe viajar suavemente a la **Estación `03 PROYECTOS`**, activar el filtro `TODOS` (para asegurar que sea visible) y enfocar/resaltar directamente la tarjeta de ese proyecto.

---

## 3. Recorrido 3D en Pantalla Completa + Aparición Lateral en Destino

Transforma el flujo vertical actual en un **escenario fijo de pantalla completa (`100vw x 100vh`) controlado por scroll y por la barra inferior de estaciones**:

1. **Cero texto durante el trayecto (Fade-out en tránsito):**
   - Calcula la distancia entre la posición actual del recorrido (`scrollProgress` de `0.0` a `1.0`) y la estación más cercana (`01 INICIO` = `0.00`, `02 HABILIDADES` = `0.25`, `03 PROYECTOS` = `0.50`, `04 ARQUITECTURA` = `0.75`, `05 CONTACTO` = `1.00`).
   - Mientras el usuario esté viajando entre estaciones (`distancia > umbral`, por ejemplo `> 0.045`), **todos los textos, títulos, tarjetas y paneles deben desaparecer (`opacity: 0; pointer-events: none`)**. Durante el viaje solo debe verse la escena wireframe 3D en movimiento y la barra de progreso inferior.
   - **Recién cuando la cámara llega y se detiene en el destino (`distancia <= umbral`)**, el contenido de esa estación aparece suavemente (`opacity: 1`).
   - Elimina las cajas oscuras gigantes centradas que tapan el canvas: el texto debe flotar limpio sobre el fondo 3D (con contraste y legibilidad perfecta) sin bloquear la estructura wireframe.

2. **Composición Lateral Alternada (no centrada "de frente"):**
   - Distribuye cada estación en **disposición lateral asimétrica (contenido a un lado y monumento/escena wireframe 3D protagonista en el lado opuesto)**:
     - **Estación `01 INICIO`:** Texto principal (`James Goñe`, rol, descripción y botones) alineado a la **izquierda**; estructura wireframe 3D principal a la **derecha**.
     - **Estación `02 HABILIDADES`:** Estructura wireframe 3D a la **izquierda**; contenido de Habilidades (`01 Programación y Arquitectura`, `02 Motores y Flujo con IA`, `03 Game Design & UI/UX`) alineado a la **derecha** en diseño compacto/tabulado o grid limpio sin tapar el lado izquierdo.
     - **Estación `03 PROYECTOS`:** Primero se completa el recorrido 3D limpio; **recién al llegar a la estación `03`**, aparece el panel de Proyectos con los filtros (`TODOS`, `COMPLETADOS`, `EN DESARROLLO`) y la navegación entre los 6 juegos (permitiendo hacer scroll interno dentro del panel de proyectos para revisar las 6 tarjetas sin sacar al usuario de la estación hasta llegar al tope/final).
     - **Estación `04 ARQUITECTURA`:** Filosofía de código escalable y pase técnico (`James Deyvi Goñe Lozano`) a la **izquierda**; monumento wireframe 3D a la **derecha**.
     - **Estación `05 CONTACTO`:** Estructura wireframe final a la **izquierda**; tablero de contacto directo (`jamesgonelozano@gmail.com`, GitHub, Upwork y formulario rápido) a la **derecha**.
   - En pantallas móviles (`< 900px`), adapta las estaciones de forma limpia y legible sin desborde horizontal (`scrollWidth == clientWidth`).

---

## Verificación y Bitácora
- Verifica que los enlaces reales sigan correctos:
  - The Angel of The Road: `https://github.com/ChemsLGDesu/TheAngelOfTheRoad`
  - Naval Warfare: `https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF`
  - RhythmPath: `https://github.com/ChemsLGDesu/RhythmPath`
  - Operación Éxodo: `https://github.com/Diego27SEN/OPERACIONEXODO`
  - ¿Y si...? Perú: `https://github.com/juanperalta-wq/what-if`
  - Upwork: `https://www.upwork.com/freelancers/~0150d627432b9f35e4?mp_source=share`
- Valida sintaxis (`node --check js/script.js`), cero errores en consola y ausencia de desborde horizontal en móvil y escritorio.
- Actualiza `Agentes/Cerebro/Bitacora_Portafolio.md` con estos cambios.