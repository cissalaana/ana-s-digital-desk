import { motion } from "motion/react";
import { useRef, useState } from "react";

import { ItemGlyph } from "./Glyphs";
import { ACCENT_VALUES, ITEMS } from "@/lib/desktop/data";
import type { AccentKey } from "@/lib/desktop/types";

interface Props {
  ids: string[];
  openIds: string[];
  accents: Record<string, AccentKey>;
  customColors: Record<string, string>;
  reduced: boolean;
  onOpen: (id: string, rect: { x: number; y: number; w: number; h: number }) => void;
}

export function Dock({ ids, openIds, accents, customColors, reduced, onOpen }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav
      aria-label="Dock"
      className="pointer-events-auto absolute bottom-3 left-1/2 z-[6500] -translate-x-1/2"
    >
      <div className="glass-panel grain flex items-end gap-1 rounded-2xl px-2.5 py-2 shadow-widget">
        {ids.map((id) => {
          const item = ITEMS[id];
          if (!item) return null;
          const color = customColors[id] ?? ACCENT_VALUES[accents[id] ?? item.accent];
          const isOpen = openIds.includes(id);
          return (
            <DockItem
              key={id}
              label={item.name}
              hovered={hovered === id}
              onHover={(v) => setHovered(v ? id : null)}
              reduced={reduced}
              isOpen={isOpen}
              onOpen={(rect) => onOpen(id, rect)}
            >
              <ItemGlyph item={item} color={color} className="h-full w-full" />
            </DockItem>
          );
        })}
      </div>
    </nav>
  );
}

function DockItem({
  children,
  label,
  hovered,
  onHover,
  isOpen,
  reduced,
  onOpen,
}: {
  children: React.ReactNode;
  label: string;
  hovered: boolean;
  onHover: (v: boolean) => void;
  isOpen: boolean;
  reduced: boolean;
  onOpen: (rect: { x: number; y: number; w: number; h: number }) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute -top-7 rounded-md border border-glass-border bg-[oklch(0.14_0.014_265_/_0.9)] px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-foreground/90"
        >
          {label}
        </motion.span>
      )}
      <motion.button
        ref={ref}
        type="button"
        data-cursor="item"
        aria-label={label}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        onFocus={() => onHover(true)}
        onBlur={() => onHover(false)}
        onClick={() => {
          const r = ref.current?.getBoundingClientRect();
          onOpen(r ? { x: r.left, y: r.top, w: r.width, h: r.height } : { x: 0, y: 0, w: 40, h: 40 });
        }}
        animate={reduced ? {} : { y: hovered ? -6 : 0, scale: hovered ? 1.1 : 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        className="h-10 w-10 rounded-lg p-0.5 sm:h-11 sm:w-11"
      >
        {children}
      </motion.button>
      <span
        aria-hidden="true"
        className={`mt-1 h-[3px] w-[3px] rounded-full transition-opacity ${
          isOpen ? "bg-cream/80 opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
