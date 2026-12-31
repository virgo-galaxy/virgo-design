import { createContext, useContext, useMemo } from 'react';

import type { TooltipProviderProps } from './Tooltip.types';

type Presentation = { [Key in 'size' | 'arrow' | 'openDelay']: TooltipProviderProps[Key] };
const TooltipPresentationContext = createContext<Presentation>({
  size: undefined,
  arrow: undefined,
  openDelay: undefined,
});

export function useTooltipPresentation() {
  return useContext(TooltipPresentationContext);
}

export function TooltipProvider({ children, size, arrow, openDelay }: TooltipProviderProps) {
  const parent = useTooltipPresentation();
  const value = useMemo(
    () => ({
      size: size ?? parent.size,
      arrow: arrow ?? parent.arrow,
      openDelay: openDelay ?? parent.openDelay,
    }),
    [size, arrow, openDelay, parent.size, parent.arrow, parent.openDelay],
  );
  return (
    <TooltipPresentationContext.Provider value={value}>
      {children}
    </TooltipPresentationContext.Provider>
  );
}
