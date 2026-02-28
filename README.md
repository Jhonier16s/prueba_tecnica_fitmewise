# 🏋️‍♂️ Prueba Técnica Fitmewise

¡Bienvenido! Este proyecto es una prueba técnica desarrollada con Next.js 16, TypeScript y un enfoque modular de componentes para la gestión de planes, usuarios, incidencias y órdenes de trabajo en un entorno fitness.

## 🚀 Stack Tecnológico

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript (strict)
- **Estilos:** CSS Modules
- **Linting:** ESLint (configuración Next.js)
- **UI:** Componentes reutilizables y desacoplados

## 📦 Scripts disponibles

```bash
npm run dev      # Arranca el servidor de desarrollo
npm run build    # Compila la app para producción
npm run start    # Inicia la app en modo producción
npm run lint     # Ejecuta el linter
```

## 🗂️ Estructura de Carpetas

- `src/components/ui/` — Componentes UI reutilizables (inputs, selects, toggles, etc.)
- `src/components/views/` — Vistas principales: NewPlanView, ProfileView, RoomDetailView, IncidentInfoView, WorkOrderView
- `public/assets/` — Recursos estáticos
- `src/types/` — Tipos TypeScript centralizados

## ✨ Features principales

- **Gestión de planes:** Creación y edición de planes con condiciones, precios y beneficios.
- **Gestión de usuarios:** Visualización y edición de perfiles.
- **Incidencias y órdenes de trabajo:** Registro, seguimiento y detalle de incidencias y tareas de mantenimiento.
- **Componentes desacoplados:** Fácil de extender y mantener.
- **Tipado estricto:** Menos bugs, más robustez.

## 🖥️ Vistas incluidas

- **NewPlanView:** Alta de nuevos planes y condiciones.
- **ProfileView:** Visualización y edición de perfil de usuario.
- **RoomDetailView:** Detalle de sala y equipamiento.
- **IncidentInfoView:** Seguimiento de incidencias.
- **WorkOrderView:** Gestión de órdenes de trabajo.

## 📝 Planificación y tiempos

Consulta el archivo [`PLANNING.md`](PLANNING.md) para ver la estimación y el tiempo real invertido en cada módulo.


## 📄 Licencia

Este proyecto es solo para fines de evaluación técnica.
