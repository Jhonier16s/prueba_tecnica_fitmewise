
import { useState, useCallback } from 'react';
import type { ViewKey } from '@/types/views';

export function useActiveView(initial: ViewKey = 'new-plan') {
  const [activeView, setActiveView] = useState<ViewKey>(initial);

  const navigate = useCallback((key: ViewKey) => {
    setActiveView(key);
  }, []);

  return { activeView, navigate } as const;
}
