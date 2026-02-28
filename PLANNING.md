# PLANNING — Prueba Técnica Fitmewise

## Estimación de Tiempo Inicial por Módulo

| Módulo/Fase                          | Tiempo estimado |
| ------------------------------------ | --------------- |
| Setup proyecto, estructura, planning | 30 min          |
| Implementar componentes visuales     | 5h 30min        |
| ├─ NewPlanView                       | 1h 50min        |
| ├─ RoomDetailView                    | 30 min          |
| ├─ IncidentInfoView                  | 1h              |
| ├─ WorkOrderView                     | 1h 20min        |
| └─ ProfileView                       | 30 min          |
| Revisión visual y pulido CSS         | 30 min          |
| Limpieza final y documentación       | 30 min          |
| **Total estimado**                   | **7h**          |

## Tiempo Real Invertido

| Módulo/Fase                          | Tiempo real  |
| ------------------------------------ | ------------ |
| Setup proyecto, estructura, planning | 25 min       |
| Implementar componentes visuales     |              |
| ├─ NewPlanView                       | 1h 40min     |
| ├─ RoomDetailView                    | 35 min       |
| ├─ IncidentInfoView                  | 50 min       |
| ├─ WorkOrderView                     | 1h 10min     |
| └─ ProfileView                       | 30 min       |
| Revisión visual y pulido CSS         | 15 min       |
| Limpieza final y documentación       | 30 min       |
| **Total real**                       | **5h 55min** |

### Stack y Arquitectura

| Capa      | Tecnología              | Justificación                                                   |
| --------- | ----------------------- | --------------------------------------------------------------- |
| Framework | Next.js 16 (App Router) | SSR/SSG listo, sin config extra para routing                    |
| Lenguaje  | TypeScript (strict)     | Tipado estático, menos bugs en runtime                          |
| Estilos   | CSS Modules             | Estilos aislados por componente, zero-runtime, sin dependencias |
| Lint      | ESLint (next config)    | Viene integrado con create-next-app                             |

### Arquitectura de Carpetas

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Layout raíz (HTML, globals)
│   ├── page.tsx                # Showcase — tabs + MobileFrame + vista activa
│   ├── globals.css             # Reset, variables CSS, estilos base
│   └── page.module.css         # Estilos del showcase
│
├── components/
│   ├── ui/                     # Micro-componentes reutilizables globales
│   │   ├── MobileFrame/        # Wrapper visual 480px con scroll
│   │   ├── Button/             # Botón genérico con variantes (primary, secondary)
│   │   ├── TextField/          # Campo de texto con label y error
│   │   ├── ToggleField/        # Campo toggle on/off con label y status etc.

│   │
│   ├── views/                  # Pantallas completas (1 por frame Figma)
│   │   ├── NewPlanView/        # Crear Nuevo Plan
│   │   ├── RoomDetailView/     # Detalle de Sala
│   │   ├── IncidentInfoView/   # Info Incidencia
│   │   ├── WorkOrderView/      # Orden de Trabajo
│   │   └── ProfileView/        # Perfil
│   │
│   └── ViewRenderer.tsx        # Mapa ViewKey → Componente
│
├── hooks/
│   └── useActiveView.ts        # Estado de navegación entre vistas
│
└── types/
    ├── index.ts                # Tipos compartidos genéricos
    └── views.ts                # ViewKey, ViewMeta, VIEWS[]
```

### Decisiones clave

1. **Feature-based**: cada componente vive junto a sus estilos. Más fácil de encontrar, mover o eliminar.
   - Cada carpeta bajo `components/views` representa una “feature” o pantalla completa (ej: `NewPlanView`, `RoomDetailView`, etc.), y dentro de cada una se agrupan todos los archivos relacionados a esa funcionalidad.
   - Los micro-componentes reutilizables (`components/ui`) también están organizados por funcionalidad atómica, no por tipo de archivo (no hay una carpeta global de solo CSS, otra de solo TSX, etc.).
   - Los estilos (CSS Modules) y la lógica (TSX, hooks) están co-localizados junto al componente o feature que los usa, facilitando el mantenimiento y la escalabilidad.
   - Si necesitas eliminar o mover una feature, solo mueves una carpeta, sin dejar archivos huérfanos.

2. **CSS Modules**: los estilos viven junto al componente que los usa (co-localización), lo que facilita el mantenimiento y la escalabilidad. Cada clase tiene scope automático, evitando colisiones y permitiendo nombres semánticos y predecibles en desarrollo. No hay dependencias de runtime ni configuración extra, y el output es CSS puro optimizado por el bundler. Esto permite trabajar con CSS real, aprovechar todo su poder y depurarlo fácilmente en DevTools. Comparado con utilidades como Tailwind o soluciones JS-in-CSS, CSS Modules es más transparente, menos mágico y más alineado con el objetivo de demostrar dominio de CSS nativo en una prueba técnica profesional.
3. **Sin state management global**: solo un `useState` en un hook para la navegación. No necesitan Context ni Redux. Esta decisión se tomó porque actualmente el alcance es una maquetación y no hay lógica de negocio compleja ni flujos de datos compartidos entre vistas. Si los requerimientos del proyecto cambian y la complejidad lo justifica (por ejemplo, múltiples vistas interactuando o lógica de negocio compartida), se puede analizar e implementar una solución de gestión de estado global adecuada (Context, Zustand, Redux, etc.). La elección siempre debe responder a la escala y necesidades reales del proyecto, evitando sobreingeniería prematura.
4. **Views vs UI**: las views son pantallas completas (importan de `ui/`). Los `ui/` son atómicos y reutilizables. Esta separación responde a una arquitectura limpia y escalable: las views orquestan la composición y el flujo de datos, mientras que los componentes de `ui/` se mantienen puros y reutilizables. Según mi experiencia, este enfoque facilita descentralizar la lógica, evita acoplamientos innecesarios y permite que cada vista evolucione de forma independiente, manteniendo el código más mantenible y fácil de testear.
5. **ViewRenderer como registro**: centraliza el mapeo key→componente. Añadir una vista nueva = 1 import + 1 línea. La gestión de vistas puede variar según los requerimientos del proyecto (routing, permisos, etc.), pero en este caso se optó por un registro explícito para mostrar de forma clara y controlada el componente propuesto según el diseño de Figma. Es una solución simple y mantenible para una demo o showcase, y puede evolucionar si el proyecto lo requiere.
6. **Tipos en `types/`**: la definición de vistas (`ViewKey`, `VIEWS[]`) vive aquí porque la usan múltiples archivos.

### Convenciones

- **Nombres**: PascalCase para componentes, camelCase para funciones/hooks.
- **Archivos CSS**: siempre `.module.css` co-locado con su componente.
- **Props**: interfaz explícita `ComponentNameProps` exportada desde el mismo archivo.
- **index.ts**: solo para re-exports.

## Limitaciones conscientes

- No se implementó validación avanzada de formularios ya que el alcance era visual.
- No se añadieron tests automatizados debido al límite de tiempo.
- No se implementó responsive beyond mobile frame ya que el diseño era mobile-first.

## Justificación de Decisiones Técnicas

> Esta sección es acumulativa. Cada decisión tomada durante el desarrollo se documenta aquí con su razonamiento, pensando en escalabilidad, mantenibilidad y buenas prácticas.

**Si el proyecto creciera:** ya tendríamos SSR/SSG, API routes, y middleware sin migración alguna.

### 2. CSS Modules sobre Tailwind, Styled Components o SCSS

**¿Por qué?** Cero dependencias de runtime. Los estilos viven junto al componente (co-localización), tienen scope automático por módulo (sin colisiones), y el output es CSS puro optimizado por el bundler. Para una prueba técnica donde quiero demostrar **dominio de CSS real** (no utilidades memorizadas), CSS Modules es la opción más honesta.

**Trade-off consciente:** más verbose que Tailwind para prototipar rápido. Pero cada clase tiene nombre semántico, es debuggeable en DevTools, y no necesito aprender una abstracción sobre CSS — _es_ CSS.

### 3. Estructura feature-based con co-localización

**¿Por qué?** Cada componente es una carpeta autónoma: `.tsx` + `.module.css` + `index.ts`. Si mañana elimino `ProfileView`, borro una carpeta y cero archivos huérfanos quedan. Si muevo `Button` a un design system externo, copio la carpeta entera.

**Alternativas descartadas:**

- Layer-based (`/styles`, `/components`, `/types` separados): obliga a saltar entre carpetas para entender un solo componente.
- FSD/DDD: sobreingeniería a esta escala. Añade capas de abstracción que no aportan valor con 5 vistas y componentes presentacionales.

### 4. Separación `views/` vs `ui/` — Jerarquía clara de componentes

**¿Por qué?** Dos niveles con responsabilidades distintas:

- `ui/` → Átomos y moléculas reutilizables. **No conocen el contexto de negocio.** Un `Button` no sabe que está en una orden de trabajo.
- `views/` → Pantallas completas que **componen** piezas de `ui/`. Conocen la estructura de la vista pero no gestionan estado global.

**Regla de dependencia:** `views/` importa de `ui/`. Nunca al revés. Esto garantiza que los micro-componentes son portables.

### 5. `useActiveView` hook en vez de estado inline en la page

**¿Por qué?** Separación vista/lógica. El hook encapsula _qué vista está activa_ y _cómo navegar_. La page solo consume `{ activeView, navigate }` sin saber cómo funciona internamente.

**Si el proyecto creciera:** podría añadir deep-linking (`?view=profile`), historial de navegación, o transiciones animadas — todo dentro del hook, sin tocar la UI.

### 6. `ViewRenderer` con `Record<ViewKey, React.FC>` tipado

**¿Por qué?** TypeScript garantiza exhaustividad. Si añado un nuevo `ViewKey` en `types/views.ts` y olvido registrar su componente en `ViewRenderer`, el compilador falla. Cero riesgo de runtime errors por vistas no mapeadas.

**Alternativa descartada:** un `switch/case` funciona, pero no ofrece verificación exhaustiva sin un `default: never` explícito, y es más verboso.

### 7. Design tokens como CSS custom properties en `:root`

**¿Por qué?** Un sistema de diseño ligero sin dependencias. Colores, radios, sombras — todo centralizado en `globals.css`. Los componentes consumen `var(--color-text-primary)` en vez de hardcodear `#1a1a1a`. Si el diseño cambia de paleta, toco un solo archivo.

**Si el proyecto creciera:** estas variables se pueden extraer a un tema, soportar dark mode con un cambio de clase en `<html>`, o migrar a un design system tokenizado sin reescribir CSS de componentes.

### 8. `MobileFrame` como contenedor visual aislado

**¿Por qué?** Las vistas del Figma son mobile (480px). En vez de forzar el viewport del navegador, encapsulamos el frame en un componente con dimensiones fijas y scroll propio. Esto permite ver las vistas pixel-perfect en cualquier pantalla, incluyendo monitores anchos durante la evaluación.

**Beneficio extra:** la persona que evalúa puede comparar lado a lado el Figma y la implementación sin redimensionar la ventana.

### 10. `TextField` y `ToggleField` como átomos en `ui/` — no acoplados a la vista

**¿Por qué?** Ambos componentes son genéricos y reutilizables:

- `TextField` acepta `label`, `placeholder`, `required`, y opcionalmente `value`/`onChange`. No sabe que está dentro de "Datos generales".
- `ToggleField` acepta `label`, `statusText`, `defaultChecked`. No sabe que controla un "Estado".

