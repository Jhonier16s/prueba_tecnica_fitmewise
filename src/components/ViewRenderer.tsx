/**
 * ViewRenderer — Mapea ViewKey a su componente correspondiente.
 *
 * Componente puro sin lógica. Actúa como registro centralizado
 * de qué key renderiza qué view. Si se añade una vista nueva,
 * solo se toca este archivo + types/views.ts.
 */

import type { ViewKey } from '@/types/views';
import { NewPlanView } from '@/components/views/NewPlanView';
import { RoomDetailView } from '@/components/views/RoomDetailView';
import { IncidentInfoView } from '@/components/views/IncidentInfoView';
import { WorkOrderView } from '@/components/views/WorkOrderView';
import { ProfileView } from '@/components/views/ProfileView';

interface ViewRendererProps {
  activeView: ViewKey;
}

const VIEW_MAP: Record<ViewKey, React.FC> = {
  'new-plan': NewPlanView,
  'room-detail': RoomDetailView,
  'incident-info': IncidentInfoView,
  'work-order': WorkOrderView,
  'profile': ProfileView,
};

export function ViewRenderer({ activeView }: ViewRendererProps) {
  const Component = VIEW_MAP[activeView];
  return <Component />;
}
