# Correcciones Visuales, Navegación y Logotipos de Proyectos — Portafolio James Goñe

Lee `Agentes/Cerebro/Bitacora_Portafolio.md` e inspecciona `index.html`, `css/style.css` y `js/script.js`.
Mantén toda la estética actual (entorno 3D en profundidad, paleta `#08080A` y `#E5B567`, ilustraciones SVG 16:9 actuales, vista de especificaciones GDD por proyecto y enlaces reales), y aplica estas **6 correcciones exactas**:

---

## 1. Corregir Recorte Superior del Panel HUD en `01 INICIO`

- **Problema:** Al haber quitado el logo izquierdo del header, la tarjeta superior de telemetría en `01 INICIO` (`RUTA 01 / 05 • DISPONIBLE PARA PROYECTOS`, `HORA • LIMA`, `BUILD`) subió demasiado y queda parcialmente tapada por la barra de navegación fija (`header`).
- **Solución:** Ajusta el posicionamiento vertical del contenedor de la estación `01 INICIO` (usando `padding-top: calc(var(--header-h, 64px) + 28px)` o el offset equivalente en su layout) para que el panel HUD quede completamente visible por debajo del header con aire suficiente tanto en escritorio (`1440px`) como en móvil (`390px`).

---

## 2. Corregir Bug de Navegación en el Header (`01 INICIO` y `05 CONTACTO` saltan a `03 PROYECTOS`)

- **Problema:** Al hacer clic en `01 INICIO` o `05 CONTACTO` desde el menú superior o la barra inferior, el recorrido pasa por la zona de `03 PROYECTOS` y el listener de scroll/hash intercepta el viaje, desviando la URL y la cámara hacia `#/proyectos`.
- **Solución:**
  - Implementa una bandera de navegación dirigida (`isProgrammaticTravel = true` + `targetStationId`) cuando el usuario hace clic en cualquier enlace del header (`01 INICIO`, `02 HABILIDADES`, `03 PROYECTOS`, `04 ARQUITECTURA`, `05 CONTACTO`), en la barra inferior de estaciones o en `SALTAR VIAJE`.
  - Mientras `isProgrammaticTravel` esté activo, bloquea cualquier captura o desvío del scroll interno de `03 PROYECTOS` y no sobreescribas el hash con estaciones intermedias hasta llegar exactamente a la estación destino (`targetStationId`).
  - Verifica que desde `05 CONTACTO` al hacer clic en `01 INICIO` viaje directo hasta `01 INICIO` (`#/inicio`), y viceversa.

---

## 3. Estación `03 PROYECTOS`: Textos más Legibles y Tarjetas Ajustadas al Alto Visible

1. **Agrandar la lista lateral izquierda (`SELECCIÓN DE JUEGO`):**
   - Aumenta el tamaño de fuente (`14px`–`15px`), el contraste y el espaciado vertical de los 6 elementos (`01 The Angel of The Road` a `06 ¿Y si...? Perú`) en la columna izquierda para que se lean con claridad sin verse diminutos.
2. **Ajustar el alto de cada tarjeta en `ARCHIVO DE PROYECTOS` para que encaje completa:**
   - Reduce ligeramente la altura del banner 16:9 y compacta los márgenes internos de cada tarjeta en el visor derecho para que **una tarjeta completa (portada + título + descripción + tags + botones) quepa íntegra dentro del alto visible del contenedor** sin quedar cortada arriba o abajo.
   - Al hacer clic en un juego de la lista izquierda (`01`–`06`), haz que su tarjeta se alinee limpia al inicio del visor (`scrollTo` con el offset exacto del contenedor, sin tapar el encabezado superior).

---

## 4. Botones Más Grandes para `VER ESPECIFICACIONES / GDD` y `REPOSITORIO` (con Ícono de GitHub)

- En cada tarjeta de proyecto (y en su cabecera GDD), reemplaza los enlaces pequeños actuales por **botones bien proporcionados y fáciles de leer** (`font-size: 13px`, `padding: 10px 16px`, borde visible y efecto hover):
  1. **Botón `VER ESPECIFICACIONES / GDD →`:** Más grande, con mayor peso visual y contraste dorado/ámbar sutil para que destaque como acción principal de lectura.
  2. **Botón `REPOSITORIO ↗` (con símbolo de GitHub):** Incluye el **ícono SVG oficial de GitHub** a la izquierda del texto `REPOSITORIO ↗` dentro de un botón estilizado (y en `Duelo de Gremios`, muestra un botón/badge equivalente `CÓDIGO PRIVADO` con ícono de candado).
  3. Aumenta también ligeramente el tamaño de letra de los metadatos inferiores (`ROL`, `ESTADO`, `REPO`) y de la descripción de cada tarjeta para mejorar la legibilidad.

---

## 5. Integrar los Logotipos Reales `.webp` de Cada Juego (Conservando los SVG de Fondo)

Ya existen en `img/projects/` los 6 logotipos reales en formato `.webp` junto a las 6 portadas `.svg` actuales. **No borres ni reemplaces los `.svg` de fondo** (siguen funcionando como prototipos visuales 16:9 mientras no haya capturas de gameplay); integra cada logotipo `.webp` como **emblema/icono oficial del juego** en dos lugares:

- **Mapeo exacto de archivos en `img/projects/`:**
  1. **The Angel of The Road** → Logo: `img/projects/Logotipo_TheAngelOfTheRoad.webp` | Fondo: `img/projects/angel-of-the-road.svg`
  2. **Naval Warfare** → Logo: `img/projects/Naval_Warfare.webp` | Fondo: `img/projects/naval-warfare.svg`
  3. **RhythmPath** → Logo: `img/projects/RhythmPath.webp` | Fondo: `img/projects/rhythm-path.svg`
  4. **Operación Éxodo** → Logo: `img/projects/Operacion_Exodo.webp` | Fondo: `img/projects/operacion-exodo.svg`
  5. **Duelo de Gremios** → Logo: `img/projects/Logotipo_DueloDeGremios.webp` | Fondo: `img/projects/duelo-de-gremios.svg`
  6. **¿Y si...? Perú** → Logo: `img/projects/Logotipo_WhatIfPeru.webp` | Fondo: `img/projects/what-if-peru.svg`

- **Dónde mostrar cada logotipo `.webp`:**
  1. **En las tarjetas de `03 PROYECTOS`:** Coloca el logotipo del juego como un emblema cuadrado con esquinas redondeadas (`52px x 52px` o `56px x 56px`, `object-fit: cover` / `contain` con fondo oscuro `#0D0E12` y borde dorado sutil) junto al título del proyecto o superpuesto en la esquina inferior izquierda del visor 16:9, dejando visible el `.svg` detrás.
  2. **En la vista de Especificaciones / GDD (`#/proyecto/...`):** Muestra el logotipo del juego en mayor tamaño (`84px x 84px` o `96px x 96px`, enmarcado con borde sutil) al lado del título principal del juego en la cabecera del GDD, manteniendo el visor 16:9 `.svg` debajo como vista de prototipo.

---

## Verificación y Bitácora
- Prueba en navegador que:
  1. El panel HUD de `01 INICIO` no se corte bajo el header.
  2. Navegar entre `01 INICIO`, `02 HABILIDADES`, `03 PROYECTOS`, `04 ARQUITECTURA` y `05 CONTACTO` llegue siempre a la estación exacta sin desviarse a Proyectos.
  3. Los 6 logotipos `.webp` carguen correctamente (`HTTP 200`, sin imágenes rotas) tanto en las tarjetas de Proyectos como en el apartado GDD de cada juego.
  4. Sin desborde horizontal en móvil (`390px`) ni escritorio (`1440px`), y `node --check js/script.js` sin errores.
- Registra los cambios en `Agentes/Cerebro/Bitacora_Portafolio.md`.