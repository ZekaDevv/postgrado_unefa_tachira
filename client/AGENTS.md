# Reglas del Frontend — Sistema de Postgrado UNEFA Táchira

## Rol del Agente
El alcance exclusivo en este repositorio (`client/`) es **diseño UI/UX y desarrollo Frontend** en React 19 + Vite 8 + Tailwind CSS v4 + Lucide React.

## Fuente Única de Verdad del Diseño
- Consulta siempre `design-system/postgrado-unefa-tachira/MASTER.md` antes de diseñar o crear componentes/páginas.
- Si existe una especificación puntual en `design-system/postgrado-unefa-tachira/pages/[pagina].md`, sus reglas sobreescriben el `MASTER.md` para esa vista.

## Skills Activas del Workspace (`.agents/skills/`)
- `ui-ux-pro-max` — Inteligencia de diseño UI/UX, accesibilidad, layouts y checklist pre-entrega.
- `design-system` — Arquitectura de tokens en 3 capas (`primitive -> semantic -> component`).
- `ui-styling` — Patrones responsivos, utilidades Tailwind CSS y theming claro/oscuro.
- `react-best-practices` — Optimización de rendimiento, carga y renderizado en React.
- `composition-patterns` — Componentes compuestos escalables en React 19 (evitar proliferación de props booleanas).
- `web-design-guidelines` — Auditoría de accesibilidad, foco, formularios, tipografía y animaciones.

## Convenciones Obligatorias
1. **Tokens semánticos primero:** Nunca escribir colores hexadecimales crudos en JSX; usar las utilidades definidas en `src/index.css` (`bg-canvas`, `bg-surface`, `bg-brand`, `text-ink`, `border-edge`, `text-accent`, etc.).
2. **Estilo Institucional Moderno (Swiss Modernism 2.0):** Azul marino institucional (`#1E3A5F`) + azul royal (`#2563EB`), sin dorado decorativo, bordes finos `1px`, radios `8px–10px`, sombras sutiles.
3. **Tipografía:** `font-serif` (`Source Serif 4`) en títulos principales (`h1`/`h2`), `font-sans` (`Inter`) en UI/tablas/formularios con `tabular-nums` en cifras/cédulas/fechas, y `font-mono` (`JetBrains Mono`) en códigos académicos/referencias.
4. **Tema Claro + Oscuro:** Toda vista y componente debe verse nítido y mantener contraste ≥ 4.5:1 en modo claro (default) y modo oscuro (`.dark`).
5. **Componentes 100% propios:** No instalar librerías de primitivas UI externas (Radix, MUI, AntD, Chakra). Construir componentes accesibles propios con WAI-ARIA, navegación por teclado y `lucide-react` (`strokeWidth={1.75}`, cero emojis como íconos).
6. **Prioridad de diseño:** Enfoque principal en el **Panel Administrativo / Coordinación de Postgrado**, manteniendo coherencia para los portales de Estudiantes, Docentes y Portal Público.
