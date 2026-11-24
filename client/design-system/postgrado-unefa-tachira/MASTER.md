# Design System Master File — Postgrado UNEFA Táchira

> **Regla de uso:** Antes de diseñar o implementar cualquier vista o componente, verifica si existe `design-system/postgrado-unefa-tachira/pages/[pagina].md`. Si existe, sus reglas sobreescriben este documento maestro; de lo contrario, sigue estrictamente estas definiciones.

---

**Proyecto:** Sistema de Automatización de Postgrado — UNEFA Táchira  
**Estilo Base:** Institucional Moderno · Swiss Modernism 2.0  
**Stack Frontend:** React 19 + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`) + Lucide React  
**Estrategia de Componentes:** 100% componentes propios accesibles en Tailwind v4 (sin librerías de primitivas externas)  
**Prioridad Inicial:** Panel Administrativo / Coordinación de Postgrado (escalable a Portal de Estudiantes, Portal de Docentes/Tutores y Portal Público)

---

## 1. Principios de Diseño

1. **Prestigio institucional sin pesadez visual:** El azul marino institucional (`#1E3A5F`) y los títulos con serif editorial (`Source Serif 4`) transmiten solemnidad académica, mientras la retícula suiza, el espacio en blanco y `Inter` garantizan velocidad y modernidad operativa.
2. **Claridad informacional (Swiss Modernism 2.0):** Retícula modular de 12 columnas, unidad base de `4px`/`8px`, bordes nítidos de `1px`, sombras mínimas y jerarquía tipográfica inequívoca.
3. **Sin ornamentos innecesarios:** Cero dorado decorativo, cero gradientes llamativos, cero glassmorphism excesivo y cero emojis como íconos. El acento azul royal (`#2563EB`) se reserva para acciones primarias, estados activos y foco.
4. **Accesibilidad nativa (WCAG AA+):** Contraste mínimo `4.5:1` en texto normal y `3:1` en texto grande/controles tanto en modo claro como oscuro; navegación completa por teclado y respeto estricto a `prefers-reduced-motion`.
5. **Densidad administrativa calibrada:** Tablas legibles con `tabular-nums`, badges semánticos de una sola línea, acciones contextuales claras y retroalimentación inmediata en formularios y flujos de aprobación.

---

## 2. Arquitectura de Color (3 Capas)

### 2.1 Paleta Primitiva

| Escala | Hex | Uso principal |
| :--- | :--- | :--- |
| **Navy 950** | `#10243E` | Sidebar institucional (opcional), hover oscuro de marca |
| **Navy 900** | `#1E3A5F` | **Color de marca institucional principal** |
| **Navy 800** | `#243B53` | Variantes secundarias institucionales |
| **Navy 700** | `#334E68` | Elementos activos suaves institucionales |
| **Navy 100** | `#D9E2EC` | Fondos tintados suaves de marca |
| **Navy 50** | `#F0F4F8` | Resaltado institucional sutil |
| **Royal 700** | `#1D4ED8` | Hover de acciones interactivas (Light) |
| **Royal 600** | `#2563EB` | **Color de acento interactivo principal (Light)** |
| **Royal 500** | `#3B82F6` | Estados interactivos intermedios |
| **Royal 400** | `#60A5FA` | **Color de acento interactivo principal (Dark)** |
| **Royal 100** | `#DBEAFE` | Fondos de selección y badges informativos |
| **Royal 50** | `#EFF6FF` | Tintado muy suave de selección |

### 2.2 Tokens Semánticos — Modo Claro vs. Modo Oscuro

> **Regla estricta:** Nunca usar valores hex crudos en componentes JSX. Usar siempre los tokens semánticos vía utilidades Tailwind (`bg-canvas`, `bg-surface`, `text-ink`, `border-edge`, `bg-brand`, `text-accent`, etc.).

| Token Semántico | Variable CSS | Light (Default) | Dark (`.dark`) | Uso |
| :--- | :--- | :--- | :--- | :--- |
| Fondo de aplicación | `--bg-canvas` | `#F8FAFC` | `#090F1D` | Fondo base del viewport / área principal |
| Superficie principal | `--bg-surface` | `#FFFFFF` | `#111827` | Tarjetas, tablas, modales, contenedores |
| Superficie elevada | `--bg-surface-elevated` | `#FFFFFF` | `#162033` | Dropdowns, popovers, modales activos |
| Superficie sutil | `--bg-surface-subtle` | `#F1F5F9` | `#1E293B` | Encabezados de tabla, inputs readonly, fondos secundarios |
| Superficie hover | `--bg-surface-hover` | `#E2E8F0` | `#273449` | Hover de filas, botones ghost/secondary |
| Marca institucional | `--color-brand` | `#1E3A5F` | `#2563EB` | Botón institucional, headers de marca, elementos clave |
| Marca hover | `--color-brand-hover` | `#162D4B` | `#3B82F6` | Hover de botón de marca |
| Texto sobre marca | `--color-on-brand` | `#FFFFFF` | `#FFFFFF` | Texto e íconos sobre `--color-brand` |
| Acento interactivo | `--color-accent` | `#2563EB` | `#60A5FA` | Links, tabs activas, indicadores, switches |
| Acento hover | `--color-accent-hover` | `#1D4ED8` | `#93C5FD` | Hover de links y controles de acento |
| Acento sutil | `--color-accent-subtle` | `#EFF6FF` | `#172554` | Fondo de item activo en sidebar, chips activos |
| Texto principal | `--text-primary` | `#0F172A` | `#F8FAFC` | Títulos, celdas principales, etiquetas |
| Texto secundario | `--text-secondary` | `#475569` | `#CBD5E1` | Subtítulos, descripciones, metadata |
| Texto atenuado | `--text-muted` | `#64748B` | `#94A3B8` | Placeholders, timestamps, texto auxiliar |
| Borde estándar | `--border-default` | `#E2E8F0` | `#1E293B` | Bordes `1px` de tarjetas, tablas, divisores |
| Borde fuerte | `--border-strong` | `#CBD5E1` | `#334155` | Bordes de inputs, hover de bordes, separadores |
| Anillo de foco | `--ring-focus` | `#2563EB` | `#60A5FA` | Anillo `:focus-visible` accesible |

### 2.3 Colores Semánticos de Estado (Solo feedback y estatus académico/administrativo)

| Estado | Light Text | Light Bg | Light Border | Dark Text | Dark Bg | Uso típico |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Success** | `#047857` | `#ECFDF5` | `#A7F3D0` | `#34D399` | `#064E3B/40` | Aprobado, Solvente, Inscrito, Verificado |
| **Warning** | `#B45309` | `#FFFBEB` | `#FDE68A` | `#FBBF24` | `#78350F/35` | Pendiente de revisión, Recaudos incompletos |
| **Danger** | `#B91C1C` | `#FEF2F2` | `#FECACA` | `#F87171` | `#7F1D1D/35` | Rechazado, Moroso, Vencido, Error |
| **Info** | `#0369A1` | `#F0F9FF` | `#BAE6FD` | `#38BDF8` | `#0C4A6E/40` | En proceso, Cohorte activa, Notificación |

---

## 3. Tipografía

### 3.1 Familias Tipográficas

- **Display y Títulos Institucionales (`font-serif`):** `Source Serif 4` (`500`, `600`, `700`) — reservada para títulos de página (`h1`), encabezados de sección relevantes (`h2`), KPIs destacados cuando proceda, y títulos del portal público.
- **Interfaz, Cuerpo y Tablas (`font-sans`):** `Inter` (`400`, `500`, `600`, `700`) — navegación, formularios, tablas, etiquetas, botones, modales y cuerpo de texto.
- **Monospace (`font-mono`):** `JetBrains Mono` (`400`, `500`) — códigos de expediente, cédulas, códigos de asignaturas, referencias bancarias y folios.

### 3.2 Escala Tipográfica

| Rol | Familia | Tamaño | Line Height | Weight | Tracking | Clase Tailwind |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Title (H1)** | Source Serif 4 | `1.875rem` (30px) | `1.2` | `600` | `-0.02em` | `font-serif text-3xl font-semibold tracking-tight` |
| **Section Title (H2)** | Source Serif 4 | `1.375rem` (22px) | `1.25` | `600` | `-0.015em` | `font-serif text-[1.375rem] font-semibold tracking-tight` |
| **Card Title (H3)** | Inter | `1rem` (16px) | `1.4` | `600` | `-0.01em` | `font-sans text-base font-semibold` |
| **KPI Value** | Inter (`tabular-nums`) | `1.75rem` (28px) | `1.15` | `700` | `-0.02em` | `font-sans text-[1.75rem] font-bold tabular-nums tracking-tight` |
| **Body Default** | Inter | `0.875rem`–`0.9375rem` (14–15px) | `1.55` | `400` | `0` | `text-sm leading-relaxed` |
| **Table Cell** | Inter (`tabular-nums`) | `0.875rem` (14px) | `1.4` | `400`/`500` | `0` | `text-sm tabular-nums` |
| **Label / Table Header** | Inter | `0.75rem` (12px) | `1.3` | `600` | `+0.04em` | `text-xs font-semibold uppercase tracking-wider` |
| **Caption / Helper** | Inter | `0.75rem` (12px) | `1.4` | `400` | `0` | `text-xs text-ink-muted` |

---

## 4. Espaciado, Retícula, Radios y Elevación

### 4.1 Retícula y Espaciado (Unidad base 4px / 8px)

- **Layout del Panel Administrativo:**
  - Sidebar izquierdo fijo colapsable: `256px` expandido / `72px` colapsado (en móvil: drawer deslizable).
  - Topbar superior sticky: `64px` (`h-16`) con breadcrumb, búsqueda global, notificaciones y selector de tema/perfil.
  - Contenedor principal: `max-w-[1440px]`, padding horizontal `px-4 sm:px-6 lg:px-8`, padding vertical `py-6`.
  - Grid de KPIs y tarjetas: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4`.
- **Escala de espaciado:** `4px` (`1`), `8px` (`2`), `12px` (`3`), `16px` (`4`), `20px` (`5`), `24px` (`6`), `32px` (`8`), `48px` (`12`).

### 4.2 Radios de Borde (Estilo Suizo Moderno)

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--radius-xs` | `4px` | Tags pequeños, indicadores internos |
| `--radius-sm` | `6px` | Badges, botones compactos, checkboxes |
| `--radius-md` | `8px` | Botones estándar, inputs, selects, ítems de menú |
| `--radius-lg` | `10px` | Tarjetas, contenedores de tablas, paneles |
| `--radius-xl` | `12px` | Modales, drawers, bloques destacados |

### 4.3 Sombras (Elevación Sutil)

| Token | Valor (Light) | Uso |
| :--- | :--- | :--- |
| `--shadow-xs` | `0 1px 2px 0 rgb(15 23 42 / 0.04)` | Inputs, botones secundarios |
| `--shadow-sm` | `0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.04)` | Tarjetas sobre canvas |
| `--shadow-md` | `0 4px 12px -2px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.04)` | Dropdowns, popovers, tooltips |
| `--shadow-lg` | `0 16px 32px -8px rgb(15 23 42 / 0.14), 0 4px 8px -4px rgb(15 23 42 / 0.06)` | Modales, drawers, command palette |

---

## 5. Especificaciones de Componentes Base (100% Propios)

### 5.1 Botones (`Button`)
- **Variantes:**
  - `primary`: Fondo `bg-brand`, texto `text-on-brand`, hover `hover:bg-brand-hover`. Acción principal por pantalla.
  - `accent`: Fondo `bg-accent`, texto blanco (`#FFFFFF`), hover `hover:bg-accent-hover`. Acciones interactivas secundarias de alta prioridad.
  - `secondary`: Fondo `bg-surface`, borde `border border-edge-strong`, texto `text-ink`, hover `hover:bg-surface-subtle`.
  - `ghost`: Fondo transparente, texto `text-ink-secondary`, hover `hover:bg-surface-subtle hover:text-ink`.
  - `danger`: Fondo `bg-danger`, texto blanco, para acciones destructivas confirmadas.
- **Tamaños:** `sm` (`h-8 px-3 text-xs`), `md` (`h-9.5 px-4 text-sm`, default), `lg` (`h-11 px-5 text-sm`), `icon` (`h-9.5 w-9.5`).
- **Reglas:** `cursor-pointer`, transición `150ms`, estado `loading` con spinner Lucide (`Loader2 animate-spin`) preservando ancho, foco visible con `focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2`.

### 5.2 Tarjetas (`Card`)
- Superficie `bg-surface`, borde `border border-edge`, radio `rounded-[var(--radius-lg)]`, sombra `shadow-xs`.
- Arquitectura compuesta (`Card`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content`, `Card.Footer`) siguiendo `composition-patterns`.

### 5.3 Tablas Administrativas (`DataTable`)
- Contenedor con `overflow-x-auto` y borde `1px border-edge rounded-[var(--radius-lg)]`.
- Encabezado `bg-surface-subtle text-xs font-semibold uppercase tracking-wider text-ink-secondary`.
- Filas `border-t border-edge hover:bg-surface-subtle/60 transition-colors`.
- Números, fechas y cédulas siempre con `tabular-nums`.
- Soporte de barra superior de búsqueda, filtros con chips en `flex-wrap`, estados vacío/carga (skeleton) y paginación.

### 5.4 Formularios (`Input`, `Select`, `Textarea`, `Field`)
- Etiqueta visible siempre arriba del campo (`text-sm font-medium text-ink`), nunca solo placeholder.
- Altura estándar `h-10`, borde `1px border-edge-strong`, radio `rounded-[var(--radius-md)]`.
- Texto de ayuda debajo (`text-xs text-ink-muted`) y mensaje de error inline (`role="alert"`, `aria-invalid`, `aria-describedby`) con ícono `AlertCircle` de Lucide.

### 5.5 Badges de Estado (`Badge`)
- Una sola línea (`whitespace-nowrap`), radio `rounded-[var(--radius-sm)]`, padding `px-2 py-0.5 text-xs font-medium`, con punto indicador o ícono `12px–14px` para no depender solo del color.

### 5.6 Modales y Drawers (`Modal`, `Drawer`)
- Overlay `bg-slate-950/50 backdrop-blur-[2px]`.
- Cierre con `Escape`, clic fuera (configurable), botón visible con `aria-label="Cerrar"`, trampa de foco (`focus trap`) y restauración del foco al cerrar.

---

## 6. Arquitectura Multi-Portal (Foco Administrativo)

| Portal | Prioridad | Estructura de Navegación | Densidad |
| :--- | :--- | :--- | :--- |
| **Panel Administrativo / Coordinación** | **1 (Principal)** | Sidebar colapsable + Topbar + Breadcrumbs + Command Search | Media-Alta (tablas, KPIs, flujos de aprobación, filtros) |
| **Portal de Estudiantes / Aspirantes** | 2 | Topbar institucional o sidebar simplificado + tarjetas de estado | Media (trámites guiados, carga de recaudos, estado de cuenta) |
| **Portal de Docentes / Tutores** | 3 | Sidebar compacto + listas de secciones/tesistas | Media (carga de actas/notas, revisión de avances) |
| **Portal Público Informativo** | 4 | Navbar institucional + Hero editorial (`Source Serif 4`) + catálogo | Baja-Media (oferta académica, requisitos, admisión) |

---

## 7. Checklist Pre-Entrega Obligatorio

- [ ] Todos los colores provienen de tokens semánticos en `src/index.css` (cero hex hardcodeados en JSX)
- [ ] Validado en **Modo Claro** y **Modo Oscuro** con contraste ≥ 4.5:1
- [ ] Cero emojis como íconos; uso exclusivo de `lucide-react` con `strokeWidth={1.75}` consistente
- [ ] `cursor-pointer` en todo elemento clickeable y estados `:hover`, `:active`, `:disabled`
- [ ] `:focus-visible` claramente visible en navegación por teclado
- [ ] `prefers-reduced-motion` respetado en animaciones y transiciones
- [ ] Tablas responsivas (`overflow-x-auto`) y cifras alineadas con `tabular-nums`
- [ ] Sin desbordamiento horizontal en `375px`, `768px`, `1024px` y `1440px`
- [ ] Patrones de composición React 19 (sin proliferación de props booleanas; componentes compuestos limpios)
