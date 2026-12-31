import {
  createContext,
  type ReactNode,
  type RefObject,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

export const PortalContainerContext = createContext<RefObject<HTMLElement | null> | null>(null);

export type PortalProviderProps = {
  /** A positioned container for a self-contained workspace, including scaled windows. */
  containerRef: RefObject<HTMLElement | null>;
  children: ReactNode;
};

export function PortalProvider({ containerRef, children }: PortalProviderProps) {
  // An ancestor's ref is assigned after descendant layout effects. Resolve it once
  // refs are attached, without ever mounting scoped content in the global body.
  const [target, setTarget] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setTarget(containerRef.current);
  }, [containerRef, children]);
  const container = useMemo(() => ({ current: target }), [target]);
  return (
    <PortalContainerContext.Provider value={container}>{children}</PortalContainerContext.Provider>
  );
}

export function Portal({ children }: { children: ReactNode }) {
  const container = useContext(PortalContainerContext);
  if (typeof document === 'undefined') return null;
  const target = container ? container.current : document.body;
  return target ? createPortal(children, target) : null;
}
