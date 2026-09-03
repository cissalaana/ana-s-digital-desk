import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef } from "react";

import type { WindowState } from "@/lib/desktop/types";

interface Props {
  state: WindowState;
  title: string;
  accentColor: string;
  bounds: { w: number; h: number };
  fullscreen: boolean;
  reduced: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (pos: { x: number; y: number }) => void;
  children: React.ReactNode;
}

export function Window({
  state,
  title,
  accentColor,
  bounds,
  fullscreen,
  reduced,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: Props) {
  const x = useMotionValue(state.pos.x);
  const y = useMotionValue(state.pos.y);
  const dragging = useRef(false);

  useEffect(() => {
    if (dragging.current) return;
    x.set(state.pos.x);
    y.set(state.pos.y);
  }, [state.pos.x, state.pos.y, x, y]);

  const maximized = state.maximized || fullscreen;
  const w = maximized ? bounds.w : Math.min(state.size.w, bounds.w - 16);
  const h = maximized ? bounds.h : Math.min(state.size.h, bounds.h - 16);

  // spatial continuity: start from the clicked icon
  const originScaleX = Math.max(0.06, state.origin.w / Math.max(w, 1));
  const originScaleY = Math.max(0.06, state.origin.h / Math.max(h, 1));
  const dx = state.origin.x + state.origin.w / 2 - (state.pos.x + w / 2);
  const dy = state.origin.y + state.origin.h / 2 - (state.pos.y + h / 2);

  return (
    <motion.div
      drag={!maximized}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: -w + 120,
        top: 0,
        right: Math.max(0, bounds.w - 120),
        bottom: Math.max(0, bounds.h - 44),
      }}
      onDragStart={() => (dragging.current = true)}
      onDragEnd={() => {
        dragging.current = false;
        onMove({ x: x.get(), y: y.get() });
      }}
      onPointerDownCapture={onFocus}
      style={{
        x: maximized ? 0 : x,
        y: maximized ? 0 : y,
        width: w,
        height: h,
        zIndex: state.z,
      }}
      className="absolute"
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0.25, scaleX: originScaleX, scaleY: originScaleY, translateX: dx, translateY: dy }
      }
      animate={{ opacity: 1, scaleX: 1, scaleY: 1, translateX: 0, translateY: 0 }}
      exit={
        reduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              scaleX: originScaleX,
              scaleY: originScaleY,
              translateX: dx,
              translateY: dy,
              transition: { duration: 0.24, ease: [0.4, 0, 0.6, 1] },
            }
      }
      transition={{ type: "spring", stiffness: 260, damping: 26, mass: 0.7 }}
    >
      <DragSurface
        onDrag={(dx2, dy2) => {
          x.set(x.get() + dx2);
          y.set(y.get() + dy2);
        }}
        onStart={() => (dragging.current = true)}
        onEnd={() => {
          dragging.current = false;
          onMove({ x: x.get(), y: y.get() });
        }}
        enabled={!maximized}
      >
        {({ handleProps }) => (
          <section
            aria-label={title}
            className="glass-panel grain flex h-full w-full flex-col overflow-hidden rounded-xl shadow-window"
            style={{ backgroundColor: "oklch(0.175 0.014 265 / 0.86)" }}
          >
            <header
              {...handleProps}
              onDoubleClick={onToggleMaximize}
              className={`flex h-9 shrink-0 items-center gap-2 border-b border-border px-3 ${
                maximized ? "" : "cursor-grab active:cursor-grabbing"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <WinDot label="Fechar" color="var(--destructive)" onClick={onClose} />
                <WinDot label="Minimizar" color="var(--hue-yellow)" onClick={onMinimize} />
                <WinDot label="Maximizar" color="var(--hue-green)" onClick={onToggleMaximize} />
              </div>
              <span className="mx-auto flex items-center gap-2 truncate font-mono text-[11px] tracking-[0.14em] uppercase text-foreground/70">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                  aria-hidden="true"
                />
                {title}
              </span>
              <span className="hidden w-14 shrink-0 text-right font-mono text-[9px] text-muted-foreground sm:block">
                ~/ana
              </span>
            </header>
            <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto">{children}</div>
          </section>
        )}
      </DragSurface>
    </motion.div>
  );
}

function WinDot({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="h-2.5 w-2.5 rounded-full border border-[oklch(0_0_0_/_0.35)] opacity-70 transition-opacity hover:opacity-100"
      style={{ backgroundColor: color }}
    />
  );
}

/** tiny pointer-drag helper so only the header drags the window */
function DragSurface({
  children,
  onDrag,
  onStart,
  onEnd,
  enabled,
}: {
  children: (a: { handleProps: React.HTMLAttributes<HTMLElement> }) => React.ReactNode;
  onDrag: (dx: number, dy: number) => void;
  onStart: () => void;
  onEnd: () => void;
  enabled: boolean;
}) {
  const last = useRef<{ x: number; y: number } | null>(null);

  const handleProps: React.HTMLAttributes<HTMLElement> = enabled
    ? {
        onPointerDown: (e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          last.current = { x: e.clientX, y: e.clientY };
          onStart();
        },
        onPointerMove: (e) => {
          if (!last.current) return;
          onDrag(e.clientX - last.current.x, e.clientY - last.current.y);
          last.current = { x: e.clientX, y: e.clientY };
        },
        onPointerUp: () => {
          if (last.current) onEnd();
          last.current = null;
        },
        onPointerCancel: () => {
          last.current = null;
        },
      }
    : {};

  return <>{children({ handleProps })}</>;
}
