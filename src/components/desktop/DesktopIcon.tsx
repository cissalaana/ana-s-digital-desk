import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { ItemGlyph } from "./Glyphs";
import { ACCENT_VALUES } from "@/lib/desktop/data";
import type { AccentKey, ItemDef, Vec } from "@/lib/desktop/types";

interface Props {
  item: ItemDef;
  accent: AccentKey;
  customColor?: string | undefined;
  pos: Vec;
  selected: boolean;
  bounds: { w: number; h: number };
  draggable: boolean;
  onSelect: () => void;
  onOpen: (rect: { x: number; y: number; w: number; h: number }) => void;
  onContext: (e: React.MouseEvent) => void;
  onMove: (pos: Vec) => void;
  reduced: boolean;
}

const ICON_W = 92;
const ICON_H = 104;

export function DesktopIcon({
  item,
  accent,
  customColor,
  pos,
  selected,
  bounds,
  draggable,
  onSelect,
  onOpen,
  onContext,
  onMove,
  reduced,
}: Props) {
  const x = useMotionValue(pos.x);
  const y = useMotionValue(pos.y);
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const dragging = useRef(false);

  useEffect(() => {
    if (dragging.current) return;
    x.set(pos.x);
    y.set(pos.y);
  }, [pos.x, pos.y, x, y]);

  const color = customColor ?? ACCENT_VALUES[accent];

  const fire = () => {
    const r = ref.current?.getBoundingClientRect();
    onOpen(
      r
        ? { x: r.left, y: r.top, w: r.width, h: r.height }
        : { x: pos.x, y: pos.y, w: ICON_W, h: ICON_H },
    );
  };

  return (
    <motion.div
      ref={ref}
      drag={draggable}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: 4,
        top: 4,
        right: Math.max(4, bounds.w - ICON_W),
        bottom: Math.max(4, bounds.h - ICON_H),
      }}
      onDragStart={() => {
        dragging.current = true;
      }}
      onDragEnd={() => {
        dragging.current = false;
        onMove({ x: x.get(), y: y.get() });
      }}
      style={{ x, y, width: ICON_W }}
      className="absolute select-none"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        data-cursor="item"
        aria-label={`${item.name} — abrir`}
        onClick={onSelect}
        onDoubleClick={fire}
        onContextMenu={onContext}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fire();
          }
        }}
        className={`group flex w-full flex-col items-center gap-1.5 rounded-lg px-1.5 pt-2 pb-1 transition-colors ${
          selected ? "bg-[oklch(1_0_0_/_0.07)] ring-1 ring-[oklch(1_0_0_/_0.16)]" : "hover:bg-[oklch(1_0_0_/_0.04)]"
        }`}
      >
        <motion.div
          animate={reduced ? {} : { y: hover ? -3 : 0, rotate: hover ? -1.2 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="h-[52px] w-[56px] drop-shadow-[0_10px_18px_oklch(0_0_0_/_0.55)]"
          style={{ opacity: item.secret ? 0.55 : 1 }}
        >
          <ItemGlyph item={item} color={color} className="h-full w-full" />
        </motion.div>
        <span
          className={`max-w-full truncate text-center font-mono text-[10.5px] tracking-wide ${
            selected ? "rounded bg-[oklch(0.6_0.14_250_/_0.35)] px-1.5 text-foreground" : "text-foreground/80"
          }`}
        >
          {item.name}
        </span>
      </button>
      {item.whisper && hover && (
        <motion.span
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] italic tracking-wide text-muted-foreground"
        >
          {item.whisper}
        </motion.span>
      )}
    </motion.div>
  );
}
