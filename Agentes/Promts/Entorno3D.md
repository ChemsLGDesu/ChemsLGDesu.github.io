# Rediseño Real a Entorno 3D en Profundidad + Apartado GDD por Proyecto

Lee `Agentes/Cerebro/Bitacora_Portafolio.md` e inspecciona `index.html`, `css/style.css` y `js/script.js`.

**Diagnóstico del problema anterior (importante):**
En la versión anterior, la web siguió comportándose como un scroll vertical plano con tarjetas/cajas oscuras (`hud-card`, bloques apilados) encima de un canvas decorativo. Eso NO es lo que se busca.
El sitio debe funcionar como un **entorno espacial 3D real en pantalla completa (`100vw x 100vh`)** donde hacer scroll hace que **la cámara avance hacia adelante en profundidad (eje Z) por una ruta/vía en perspectiva** pasando monumentos wireframe 3D a los lados, y donde cada proyecto tenga además su propio **apartado dedicado de especificaciones (GDD)**.

---

## 1. Verdadero Recorrido 3D en Profundidad (Sin Página Plana)

1. **Viewport Fijo (`100vw x 100vh`) + Scroll como Control de Cámara Z:**
   - El contenedor visual principal debe ser fijo (`position: fixed; inset: 0; overflow: hidden`) sobre un track de scroll virtual (`height: 600vh` o wheel/touch controlado con inercia suave). Las secciones **NO deben scrollear verticalmente como una página plana**.
   - **Motor 3D en Canvas (Perspectiva Z real):** Programa en `js/script.js` una proyección perspectiva 3D real (`scale = fov / (fov + z)`):
     - Dibuja una **ruta/corredor en perspectiva hacia el horizonte** (líneas de fuga, retícula de suelo, rieles/guías luminosas y partículas flotantes con bokeh suave) por donde **la cámara avanza hacia adelante (`z` decreciendo hacia el espectador)** al hacer scroll.
     - Ubica **5 monumentos/estructuras wireframe 3D** a distintas profundidades `Z` del recorrido (alternando izquierda y derecha del camino):
       - **Z = Estación 01 (`01 INICIO`):** Estructura arquitectónica / portal wireframe a la **derecha**.
       - **Z = Estación 02 (`02 HABILIDADES`):** Torres/nodos modulares wireframe a la **izquierda**.
       - **Z = Estación 03 (`03 PROYECTOS`):** Puente/estación central en perspectiva.
       - **Z = Estación 04 (`04 ARQUITECTURA`):** Pabellón/cúpula wireframe a la **derecha**.
       - **Z = Estación 05 (`05 CONTACTO`):** Terminal/faro wireframe a la **izquierda**.
     - Al mover el ratón, aplica inclinación/parallax sutil de cámara (`cameraX`, `cameraY`) para reforzar la sensación de profundidad 3D.

2. **Transición Limpia en Tránsito y Texto Flotante Lateral (Sin Cajas Opacas):**
   - **Durante el desplazamiento entre estaciones:** Cuando la cámara está viajando entre un hito `Z` y otro, **todos los textos e interfaces desaparecen (`opacity: 0; pointer-events: none`)**; solo se ve el vuelo 3D por la ruta y la barra de estaciones inferior.
   - **Al llegar a cada destino:** El texto aparece suavemente (`opacity: 1`) **flotando directamente sobre el espacio 3D** (sin cajas ni paneles oscuros detrás, igual que EightyThree Design) en el lado opuesto al monumento 3D:
     - **01 INICIO:** Texto flotante a la **izquierda**; monumento 3D a la **derecha**.
     - **02 HABILIDADES:** Monumento 3D a la **izquierda**; texto y listado técnico flotando a la **derecha** (sin tarjetas opacas).
     - **03 PROYECTOS:** Al llegar a la estación `03`, se despliega el visor/grid de los 6 proyectos con filtros (`TODOS`, `COMPLETADOS`, `EN DESARROLLO`) y scroll interno limpio dentro del área de proyectos para ver los 6 juegos sin perder el entorno 3D.
     - **04 ARQUITECTURA:** Filosofía de código escalable y ficha de perfil flotando a la **izquierda**; monumento 3D a la **derecha**.
     - **05 CONTACTO:** Monumento 3D a la **izquierda**; enlaces directos (`jamesgonelozano@gmail.com`, GitHub, Upwork) y formulario rápido flotando a la **derecha**.

---

## 2. Limpieza del Header y Desplegable en `03 PROYECTOS ▾`

1. **Eliminar logo izquierdo:** Quita por completo el bloque `JG / JAMES GOÑE` de la esquina superior izquierda del `<header>`. Deja `01 INICIO` tal como está (sin flecha ni submenú).
2. **Desplegable exclusivo en `03 PROYECTOS ▾`:** Al pasar el cursor o hacer clic en `03 PROYECTOS ▾`, despliega la lista numerada con los 6 juegos (`01 The Angel of The Road`, `02 Naval Warfare`, `03 RhythmPath`, `04 Operación Éxodo`, `05 Duelo de Gremios`, `06 ¿Y si...? Perú`). Al elegir uno, abre directamente su **Apartado de Especificaciones (GDD)** (o viaja a Proyectos y lo enfoca).

---

## 3. Apartado Dedicado de Especificaciones / GDD por Proyecto (Sin Quitar el Link al Repo)

Cada tarjeta de proyecto en la Estación `03` debe conservar **dos acciones claras**:
- **Acción 1 (Mantener):** Botón/enlace directo `REPOSITORIO ↗` hacia GitHub (o `CÓDIGO PRIVADO` en Duelo de Gremios).
- **Acción 2 (Nuevo):** Al hacer clic en la portada, el título del juego o el botón `VER ESPECIFICACIONES / GDD →`, se abre un **apartado dedicado del proyecto** (vista completa integrada con ruta hash como `#/proyecto/angel-of-the-road` y botón `← VOLVER AL RECORRIDO` para regresar exactamente a la Estación `03 PROYECTOS` sin recargar ni perder el estado 3D).

### Estructura de cada Apartado de Proyecto (GDD Técnico):
Diseña esta vista con estética de documento técnico de estudio de videojuegos (mismo tema oscuro `#08080A`, acentos dorados `#E5B567`, tipografía sans + mono, y fondo wireframe sutil):
- **Cabecera del Juego:** Número (`01`–`06`), Estado (`COMPLETADO` / `EN DESARROLLO`), Título del juego, Rol exacto de James Goñe, Stack tecnológico y botón directo `ABRIR REPOSITORIO EN GITHUB ↗`.
- **Visor Principal:** Imagen/portada 16:9 en grande (`img/projects/...`).
- **Secciones estructuradas del GDD (con contenido real base de cada proyecto y bloques listos para ampliar):**
  1. **01 // DE QUÉ TRATA (CONCEPTO Y SINOPSIS):** Resumen claro de la premisa y objetivo del juego.
  2. **02 // MECÁNICAS PRINCIPALES:** Lista técnica de las mecánicas core del juego.
  3. **03 // JUGABILIDAD Y LOOP DE JUEGO:** Cómo juega el usuario, controles, progresión y feedback.
  4. **04 // ARQUITECTURA Y MI APORTE TÉCNICO:** Sistemas programados en C# / Unity / UI Toolkit / UGS / patrones usados.

Incluye los 6 proyectos con sus datos y enlaces reales:
1. **The Angel of The Road** — Rol: `Game Designer & UI Designer` | Estado: `Completado` | Repo: `https://github.com/ChemsLGDesu/TheAngelOfTheRoad` (Juego 2D donde un ángel guardián protege a Luna, una niña sonámbula, arrastrando obstáculos del camino y gestionando un medidor de despertar).
2. **Naval Warfare** — Rol: `Programador & Game Developer` | Estado: `Completado` | Repo: `https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF` (Combate naval 3D en Unity con predicción de trayectoria de cañones, Object Pooling y feedback visual/sonoro).
3. **RhythmPath** — Rol: `Creador & Programador C#` | Estado: `En desarrollo` | Repo: `https://github.com/ChemsLGDesu/RhythmPath` (Juego de ritmo arcade 2D en Unity 6 con 4 carriles, sincronización precisa por BPM usando `AudioSettings.dspTime` y UGS Leaderboards).
4. **Operación Éxodo** — Rol: `Contribuidor / Game Developer` | Estado: `Completado` | Repo: `https://github.com/Diego27SEN/OPERACIONEXODO` (Acción/supervivencia 3D en Unreal Engine 5 con sistemas de armas, apuntado, salud/estamina, rescate de supervivientes y UI).
5. **Duelo de Gremios** — Rol: `Creador & Game Developer` | Estado: `En desarrollo` | Repo: Privado (RPG táctico 2D asíncrono tipo piedra-papel-tijera entre Guerrero, Mago y Asesino con Unity Gaming Services: Cloud Save, Cloud Code, Matchmaking y UI Toolkit).
6. **¿Y si...? Perú (Aventura Narrativa Histórica)** — Rol: `Game Designer & UI Developer` | Estado: `Completado` | Repo: `https://github.com/juanperalta-wq/what-if` (Narrativa histórica interactiva ambientada en la Guerra del Pacífico con árboles de decisión basados en nodos/ScriptableObjects y UI Toolkit).

---

## Verificación y Bitácora
- Asegúrate de que funcione fluido en escritorio (`1440px`) y móvil (`390px`), sin desborde horizontal (`scrollWidth == clientWidth`), con `node --check js/script.js` sin errores y respetando `prefers-reduced-motion`.
- Actualiza `Agentes/Cerebro/Bitacora_Portafolio.md` documentando este cambio.