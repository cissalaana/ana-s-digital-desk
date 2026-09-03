export type AccentKey =
  | "blue"
  | "sky"
  | "yellow"
  | "terracotta"
  | "pink"
  | "green"
  | "bone"
  | "graphite";

export type ItemKind = "folder" | "file" | "app" | "trash";

export interface ItemDef {
  id: string;
  name: string;
  kind: ItemKind;
  accent: AccentKey;
  /** app / file sub-glyph identifier */
  glyph?: string;
  /** ids of items shown inside, when this opens as a folder listing */
  children?: string[];
  /** small text revealed on hover */
  whisper?: string;
  /** preferred window size */
  size?: { w: number; h: number };
  secret?: boolean;
}

export interface Vec {
  x: number;
  y: number;
}

export interface WindowState {
  id: string;
  z: number;
  minimized: boolean;
  maximized: boolean;
  pos: Vec;
  size: { w: number; h: number };
  origin: { x: number; y: number; w: number; h: number };
}
