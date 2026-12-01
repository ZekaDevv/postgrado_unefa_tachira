# Reglas de Ingeniería y Diseño Frontend — Sistema de Postgrado UNEFA Táchira

## 1. Rol del Agente y Propósito en Equipo
- **Alcance exclusivo:** Desarrollo Frontend y diseño UI/UX dentro de `client/` (**React 19 + Vite 8 + React Router 7 + Tailwind CSS v4 + Lucide React**).
- **Trabajo colaborativo (equipo de 4 desarrolladores):** Este archivo es el contrato técnico único para cualquier agente de IA. Todo código generado o refactorizado **debe ser 100% homogéneo** en arquitectura, modularidad, nomenclatura y estilo visual, sin improvisar estructuras alternativas.

---

## 2. Protocolo Obligatorio Pre-Ejecución (Lectura Forzosa de Diseño y Skills)

> **REGLA DE BLOQUEO:** Antes de diseñar, crear, modificar o refactorizar código, **DEBES leer con tu herramienta de lectura de archivos** las fuentes aplicables de esta lista. Está prohibido asumir su contenido de memoria o saltarlas.

### 2.1 Fuentes de Verdad del Diseño
1. `design-system/postgrado-unefa-tachira/MASTER.md` — Lectura obligatoria antes de tocar cualquier componente, tabla, formulario, modal o vista.
2. `design-system/postgrado-unefa-tachira/pages/[pagina].md` — Si existe una especificación puntual para la vista actual, sus reglas tienen precedencia sobre `MASTER.md`.

### 2.2 Matriz de Activación Obligatoria de Skills (`.agents/skills/`)
Consulta siempre el `SKILL.md` (y sus reglas internas cuando aplique) según el tipo de tarea:

| Cuándo activar (Disparador obligatorio) | Skill a leer (Ruta relativa a `client/`) |
| :--- | :--- |
| Diseñar vistas nuevas, flujos UX, tablas densas, jerarquía visual o validar calidad UI | `.agents/skills/ui-ux-pro-max/SKILL.md` |
| Crear o ajustar tokens CSS, variables de tema o especificaciones de componentes base | `.agents/skills/design-system/SKILL.md` |
| Maquetar layouts responsivos, grillas, espaciados Tailwind v4 y modo claro/oscuro (`.dark`) | `.agents/skills/ui-styling/SKILL.md` |
| Diseñar APIs de componentes, modales, tarjetas, contextos React 19 o refactorizar props | `.agents/skills/composition-patterns/SKILL.md` |
| Escribir páginas, hooks, manejo de estado, búsquedas/filtros u optimizar rendimiento/bundle | `.agents/skills/react-best-practices/SKILL.md` |
| Auditar formularios, foco por teclado, WAI-ARIA, tipografía y antes de cerrar una entrega UI | `.agents/skills/web-design-guidelines/SKILL.md` |

---

## 3. Arquitectura Oficial: Feature-Based Modular (`src/`)

Todo el código fuente debe respetar estrictamente esta estructura de directorios:

```text
src/
├── App.jsx                  # Enrutamiento principal y proveedores globales
├── main.jsx                 # Punto de montaje React 19
├── index.css                # Arquitectura de tokens en 3 capas y configuración Tailwind v4
├── components/
│   └── ui/                  # EXCLUSIVAMENTE primitivas atómicas reutilizables (cero lógica de negocio)
├── hooks/                   # Hooks transversales agnósticos al dominio (ej. useTheme, useDialogFocus)
├── utils/                   # Utilidades puras transversales (ej. cn, createLocalStore, search, exportadores)
└── features/
    └── <nombre-feature>/    # Módulo de dominio autocontenido en kebab-case
        ├── components/      # Componentes propios del feature (organizados por subdominio + shared/)
        ├── constants/       # Catálogos, opciones fijas y constantes normativas del módulo
        ├── context/         # Contextos y Providers exclusivos del feature (cuando aplique)
        ├── data/            # Datos mock JSON o semillas locales del módulo
        ├── hooks/           # Hooks de store/estado y hooks de vista/filtrado del módulo
        ├── pages/           # Vistas de ruta (solo orquestación, sin lógica pesada inline)
        └── utils/           # Funciones puras: normalizadores, selectores, mutaciones y validadores
```

### Reglas de Fronteras Arquitectónicas
1. **Prohibido crear carpetas globales por capa de negocio:** No crear `src/pages/`, `src/data/`, `src/config/`, `src/services/` ni `src/components/<dominio>/`. Todo módulo funcional vive dentro de `src/features/<feature>/` (incluyendo `auth` y `layout`).
2. **Regla de oro para `src/components/ui/`:** Solo entran componentes **estrictamente atómicos**, **sin lógica de negocio** y **reutilizados en 2 o más features** (`Button`, `Card`, `Input`, `Label`, `Select`, `Textarea`, `FieldError`, `SearchInput`, `Badge`, `ProgressBar`, `CollapsibleSummary`, `Modal`). Antes de crear un componente nuevo, inspecciona `src/components/ui/`, `src/hooks/` y `src/utils/` para reutilizar lo existente.
3. **Bajo acoplamiento entre features:** Un feature no debe importar componentes internos privados de otro feature. Si una pieza visual genuinamente atómica se necesita en múltiples features, se promueve a `src/components/ui/`; si es una utilidad pura genérica, a `src/utils/`.
4. **Cero archivos barril (`index.js`):** Importa siempre desde la ruta directa del módulo para garantizar *tree-shaking* óptimo en Vite/Rolldown.

---

## 4. Estándares de Ingeniería, Modularidad y Buenas Prácticas

1. **Principio de Responsabilidad Única (SRP) y Tamaño de Archivos:**
   - **Prohibidos los archivos monolíticos.** Mantén cada archivo enfocado en una única responsabilidad con un objetivo de **≤ 220 líneas** y un **límite máximo de 300 líneas**.
   - Si un formulario, detalle o página crece más allá de ese umbral, divídelo en subcomponentes por sección (`*Fields.jsx`, `*Section.jsx`, `*Table.jsx`, `*FiltersBar.jsx`), hooks de vista (`use*View.js`) y helpers puros (`*Helpers.js`).
2. **Separación estricta entre UI, Estado y Lógica Pura:**
   - **`pages/*Page.jsx`:** Solo conectan hooks con secciones visuales y modales. Nunca declares tablas extensas, validaciones complejas ni transformaciones de datos dentro de la página.
   - **`hooks/use*.js`:** Encapsulan estado React, sincronización (`createLocalStore` / `useSyncExternalStore`) y filtros derivados memorizados.
   - **`utils/*.js`:** Contienen funciones 100% puras y deterministas (normalización de registros, reglas normativas, validaciones de formularios, mapeos de exportación).
3. **Patrones obligatorios en React 19:**
   - **Sin `forwardRef`:** Recibe `ref` directamente como prop estándar en componentes funcionales.
   - **Lectura de contexto:** Usa `use(Context)` de React 19 en lugar de `useContext(Context)`.
   - **Composición sobre props booleanas:** Usa componentes compuestos (`Card.*`, `Modal.*`) y `children` en lugar de multiplicar flags booleanos que condicionen el renderizado.
   - **Cero componentes inline:** Nunca declares funciones de componente dentro del cuerpo de otro componente. Extrae configuraciones y constantes estáticas al nivel de módulo.
4. **Contratos inmutables al refactorizar:** Al limpiar o modularizar código existente, **no cambies los inputs, outputs, firmas de hooks ni claves de `localStorage`** salvo que el requerimiento lo pida explícitamente.
5. **Convenciones de Nomenclatura:**
   - Carpetas de features/subdominios: `kebab-case` (`personal-academico`, `admision`).
   - Componentes y páginas: `PascalCase.jsx` (`DirectorioPage.jsx`, `AdmisionTable.jsx`).
   - Hooks: `useCamelCase.js` (`useParticipantes.js`, `useRowSelection.js`).
   - Utilidades y constantes: `camelCase.js`, con constantes exportadas en `UPPER_SNAKE_CASE`.

---

## 5. Convenciones de Diseño UI/UX y Accesibilidad

1. **Tokens semánticos primero:** Prohibido escribir colores hexadecimales crudos (`#...`) o escalas de color crudas de Tailwind (`bg-blue-600`, `text-red-600`) en JSX. Usa exclusivamente las utilidades semánticas definidas en `src/index.css` (`bg-canvas`, `bg-surface`, `bg-brand`, `text-ink`, `text-ink-secondary`, `border-edge`, `text-accent`, `text-danger`, `bg-success-bg`, etc.).
2. **Estilo Institucional Moderno (Swiss Modernism 2.0):** Azul marino institucional (`#1E3A5F`) + azul royal (`#2563EB`), cero dorado decorativo, bordes nítidos de `1px`, radios moderados (`--radius-sm` a `--radius-xl`) y sombras sutiles.
3. **Tipografía institucional:**
   - `font-serif` (`Source Serif 4`) reservada para títulos principales (`h1`, `h2`).
   - `font-sans` (`Inter`) para interfaz, tablas y formularios, aplicando siempre `tabular-nums` en cifras, cédulas, fechas, índices y contadores.
   - `font-mono` (`JetBrains Mono`) en códigos de expediente, referencias, cédulas en tablas y códigos de unidades curriculares.
4. **Tema Claro + Oscuro obligatorio:** Toda vista y componente debe mantener nitidez visual y contraste WCAG AA (**≥ 4.5:1**) tanto en modo claro (default) como en modo oscuro (`.dark`).
5. **Componentes 100% propios y accesibles (WAI-ARIA):**
   - Prohibido instalar librerías de primitivas externas (Radix, MUI, AntD, Chakra, Headless UI).
   - Todo modal debe construirse sobre `src/components/ui/Modal.jsx` (que garantiza `role="dialog"`, `aria-modal="true"`, cierre con `Escape`, trampa de foco `Tab` y restauración de foco).
   - Todo campo de formulario requiere `<Label htmlFor="...">` visible y errores anunciados con `FieldError` (`role="alert"`).
   - Iconografía exclusiva con `lucide-react` usando `strokeWidth={1.75}` consistente (**cero emojis** como íconos en UI o código).
6. **Prioridad Multi-Portal:** Foco principal en el **Panel Administrativo / Coordinación de Postgrado**, manteniendo coherencia escalable para los portales de Estudiantes, Docentes y Portal Público.

---

## 6. Flujo de Trabajo Colaborativo y Checklist Pre-Entrega (Definition of Done)

Antes de dar por finalizada cualquier tarea o abrir un Pull Request hacia `develop`, el agente **debe verificar**:

- [ ] Se leyeron explícitamente `MASTER.md` y las skills aplicables de `.agents/skills/`.
- [ ] Se reutilizaron las primitivas de `src/components/ui/`, `src/hooks/` y `src/utils/` sin duplicar lógica existente.
- [ ] Todo archivo nuevo o editado respeta la estructura `src/features/<modulo>/` y se mantiene bajo el límite de modularidad (≤ 300 líneas).
- [ ] Las rutas nuevas fueron registradas limpiamente en `src/features/layout/constants/navigation.js` y `src/App.jsx`.
- [ ] Cero colores hardcodeados en JSX, `tabular-nums` en datos numéricos, accesibilidad por teclado verificada y contraste correcto en claro/oscuro.
- [ ] `pnpm run lint` ejecutado con **0 errores y 0 advertencias**.
- [ ] `pnpm run build` ejecutado con compilación exitosa de producción.
