import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type MapHighlightValue = {
  hovered: string | null;
  setHovered: (slug: string | null) => void;
};

const MapHighlightContext = createContext<MapHighlightValue | null>(null);

export function MapHighlightProvider({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const value = useMemo(() => ({ hovered, setHovered }), [hovered]);
  return <MapHighlightContext.Provider value={value}>{children}</MapHighlightContext.Provider>;
}

export function useMapHighlight() {
  const ctx = useContext(MapHighlightContext);
  if (!ctx) throw new Error("useMapHighlight must be used within a MapHighlightProvider");
  return ctx;
}
