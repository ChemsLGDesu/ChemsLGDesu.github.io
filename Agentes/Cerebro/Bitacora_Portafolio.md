# Bitácora del Portafolio — James Goñe

**Última actualización:** 3 de diciembre de 2026
**Ruta del proyecto:** `C:\Users\Alumno\Documents\GitHub\ChemsLGDesu.github.io`
**Estado general:** rediseño editorial completo en el árbol de trabajo, validado en navegador. Pendiente commit, push y despliegue en GitHub Pages.

---

## 1. Resumen del proyecto

Landing page estática para GitHub Pages con el perfil de **James Deyvi Goñe Lozano** (Game Developer, Programador C#, Game Designer & UI Designer).

- **Stack:** HTML5 semántico + CSS3 + JavaScript vanilla (sin frameworks ni CDN).
- **Diseño:** dirección editorial/técnica oscura, wireframe y acentos ámbar; responsive mobile-first.
- **Secciones:** Inicio, Manifiesto, Habilidades, Proyectos, Filosofía, Perfil y Contacto.
- **Briefs de referencia:** `Agentes/Promts/Pront para el Portafolio.md` (base) y `Agentes/Promts/Diseño_Portafolio.md` (rediseño del 3 dic 2026).

---

## 2. Decisiones tomadas

| Tema | Decisión | Motivo |
|---|---|---|
| CSS | CSS propio en `css/style.css` | El brief permitía `style.css` si no se usaba Tailwind. Da control total del diseño sin depender de un CDN. |
| Portadas | SVG placeholder tintado por proyecto con la variable `--pa` | El brief pedía un espacio para imagen/GIF; aún no hay capturas reales. |
| Estados | 4 completados + 2 en desarrollo | El brief de rediseño (3 dic 2026) confirma esta distribución. |
| Upwork | Enlace genérico a `https://www.upwork.com/` | No se proporcionó la URL del perfil. **Por reemplazar.** |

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

---

## 4. Estado de los proyectos

| # | Proyecto | Rol | Estado actual | Enlace |
|---|---|---|---|---|
| 01 | The Angel of The Road | Game Designer & UI Designer | Completado | https://github.com/ChemsLGDesu/TheAngelOfTheRoad |
| 02 | Naval Warfare | Programador & Game Developer | Completado | https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF |
| 03 | RhythmPath | Creador | En desarrollo (confirmado en el brief) | https://github.com/ChemsLGDesu/RhythmPath |
| 04 | Operación Éxodo | Contribuidor / Game Developer | Completado | https://github.com/Diego27SEN/OPERACIONEXODO |
| 05 | Duelo de Gremios | Creador | En desarrollo (asumido) | Código privado |
| 06 | Aventura Narrativa Histórica | Game Designer & UI Developer | Completado (asumido) | Código privado |

**Tecnologías de Duelo de Gremios según el brief:** Unity, UGS, Cloud Save, Matchmaker, UI Toolkit.
**Aventura Narrativa:** árboles de decisión con ScriptableObjects y UI Toolkit (Guerra del Pacífico).

> Actualización 3 dic 2026: el nuevo brief de rediseño confirma **4 completados + 2 en desarrollo** y detalla roles, tecnologías y enlaces de los 6 proyectos. La tabla anterior se conserva como registro histórico.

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
│       └── placeholder.svg
└── Agentes/
    ├── Cerebro/
    │   └── Bitacora_Portafolio.md   ← este archivo
    └── Promts/
        ├── Pront para el Portafolio.md
        └── Diseño_Portafolio.md
```

---

## 7. Pendientes / por confirmar

1. **URL real de Upwork** (reemplazar el enlace genérico).
2. **Confirmar con el autor** los estados de Duelo de Gremios y Aventura Narrativa (el brief de rediseño los da como 2 en desarrollo / 4 completados).
3. **Capturas reales** de los proyectos (hoy son placeholders SVG).
4. **Commitear el workflow y desplegar con GitHub Actions** (ver sección 8).
5. Opcional: revisar textos de cada proyecto para que coincidan exactamente con el portafolio deseado.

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
& "C:\Program Files\Inkscape\bin\python.exe" -m http.server 8123 --bind 127.0.0.1 --directory "C:\Users\Alumno\Documents\GitHub\ChemsLGDesu.github.io"
```

- **Link local:** http://127.0.0.1:8123/
- También funciona abriendo directamente `index.html` en el navegador.

Validar de nuevo:

```powershell
node --check js/script.js
& "C:\Program Files\Inkscape\bin\python.exe" "C:\Users\Alumno\AppData\Local\Temp\opencode\validate_site.py"
```

---

## 10. Para la próxima sesión

1. Leer esta bitácora antes de tocar código.
2. Revisar la lista de pendientes de la sección 7.
3. Si se agregan capturas: guardarlas en `img/projects/` y actualizar los `<img>` de `index.html`.
4. Registrar aquí cada cambio nuevo con su fecha, para no perder el hilo.
