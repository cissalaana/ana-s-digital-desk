import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { ACCENT_SWATCHES, ACCENT_VALUES } from "@/lib/desktop/data";
import type { AccentKey } from "@/lib/desktop/types";

export interface MenuTarget {
  itemId: string | null;
  name: string;
  x: number;
  y: number;
}

interface Props {
  target: MenuTarget;
  onClose: () => void;
  onOpen: () => void;
  onAccent: (accent: AccentKey) => void;
  onCustomColor: (color: string) => void;
  onOrganize: () => void;
  onResetDesktop: () => void;
}

export function ContextMenu({
  target,
  onClose,
  onOpen,
  onAccent,
  onCustomColor,
  onOrganize,
  onResetDesktop,
}: Props) {
  const [view, setView] = useState<"root" | "color">("root");

  useEffect(() => {
    const off = () => onClose();
    window.addEventListener("pointerdown", off);
    window.addEventListener("keydown", (e) => e.key === "Escape" && onClose());
    return () => window.removeEventListener("pointerdown", off);
  }, [onClose]);

  const isItem = Boolean(target.itemId);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.12 }}
      onPointerDown={(e) => e.stopPropagation()}
      role="menu"
      className="glass-panel grain fixed z-[9000] w-56 overflow-hidden rounded-xl p-1.5 shadow-widget"
      style={{ left: target.x, top: target.y }}
    >
      <div className="label-mono px-2 pt-1 pb-2 truncate">{isItem ? target.name : "Desktop"}</div>

      {view === "root" ? (
        <div className="flex flex-col">
          {isItem && (
            <MenuButton
              onClick={() => {
                onOpen();
                onClose();
              }}
            >
              Open
            </MenuButton>
          )}
          {isItem && <MenuButton onClick={() => setView("color")}>Change color…</MenuButton>}
          <MenuButton
            onClick={() => {
              onOrganize();
              onClose();
            }}
          >
            Organize desktop
          </MenuButton>
          <MenuButton
            onClick={() => {
              onResetDesktop();
              onClose();
            }}
          >
            Reset to default
          </MenuButton>
          <div className="mt-1 border-t border-border px-2 pt-2 pb-1 font-mono text-[9.5px] leading-relaxed text-muted-foreground">
            duplo clique abre · arraste para mover
          </div>
        </div>
      ) : (
        <div className="p-1">
          <div className="grid grid-cols-4 gap-2 pb-2">
            {ACCENT_SWATCHES.map((s) => (
              <button
                key={s.key}
                type="button"
                aria-label={s.label}
                title={s.label}
                onClick={() => {
                  onAccent(s.key);
                  onClose();
                }}
                className="h-7 w-full rounded-md border border-[oklch(1_0_0_/_0.18)] transition-transform hover:scale-105"
                style={{ backgroundColor: ACCENT_VALUES[s.key] }}
              />
            ))}
          </div>
          <label className="flex items-center justify-between gap-2 border-t border-border px-1 pt-2 font-mono text-[10px] text-muted-foreground">
            Custom color
            <input
              type="color"
              onChange={(e) => onCustomColor(e.target.value)}
              className="h-6 w-10 cursor-pointer rounded border border-border bg-transparent"
              aria-label="Escolher cor personalizada"
            />
          </label>
          <button
            type="button"
            onClick={() => setView("root")}
            className="mt-2 w-full rounded-md px-2 py-1.5 text-left font-mono text-[10px] text-muted-foreground hover:bg-[oklch(1_0_0_/_0.06)]"
          >
            ← back
          </button>
        </div>
      )}
    </motion.div>
  );
}

function MenuButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className="rounded-md px-2 py-1.5 text-left text-[12.5px] text-foreground/90 transition-colors hover:bg-[oklch(1_0_0_/_0.07)]"
    >
      {children}
    </button>
  );
}
