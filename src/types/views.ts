export const VIEW_KEYS = [
  'new-plan',
  'room-detail',
  'incident-info',
  'work-order',
  'profile',
] as const;

export type ViewKey = (typeof VIEW_KEYS)[number];

export interface ViewMeta {
  key: ViewKey;
  label: string;
}

export const VIEWS: ViewMeta[] = [
  { key: 'new-plan', label: 'Crear Nuevo Plan' },
  { key: 'room-detail', label: 'Detalle de Sala' },
  { key: 'incident-info', label: 'Info Incidencia' },
  { key: 'work-order', label: 'Orden de Trabajo' },
  { key: 'profile', label: 'Perfil' },
];
