import { createContext, useContext } from "react";

export interface DesktopApi {
  openItem: (id: string, rect?: { x: number; y: number; w: number; h: number }) => void;
  closeItem: (id: string) => void;
  discover: (label: string) => void;
  discovered: string[];
}

export const DesktopContext = createContext<DesktopApi>({
  openItem: () => {},
  closeItem: () => {},
  discover: () => {},
  discovered: [],
});

export const useDesktop = () => useContext(DesktopContext);
