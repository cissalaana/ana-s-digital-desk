import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Props {
  pos: { x: number; y: number };
  bounds: { w: number; h: number };
  draggable: boolean;
  z: number;
  reduced: boolean;
  onMove: (pos: { x: number; y: number }) => void;
  onAbout: (rect: { x: number; y: number; w: number; h: number }) => void;
}

/**
 * Ana.exe — the personal widget.
 * Replace the placeholder frame with a real photo: drop the file in
 * src/assets/ and import it into <img src={...} /> below.
 */
export function PersonalWidget({ pos, bounds, draggable, z, reduced, onMove, onAbout }: Props) {
  const x = useMotionValue(pos.x);
  const y = useMotionValue(pos.y);
  const dragging = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(true);

  useEffect(() => {
    if (dragging.current) return;
    x.set(pos.x);
    y.set(pos.y);
  }, [pos.x, pos.y, x, y]);

  useEffect(() => {
    const id = window.setInterval(() => setLive((v) => !v), 1600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      ref={ref}
      drag={draggable}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: 4,
        top: 4,
        right: Math.max(4, bounds.w - 244),
        bottom: Math.max(4, bounds.h - 320),
      }}
      onDragStart={() => (dragging.current = true)}
      onDragEnd={() => {
        dragging.current = false;
        onMove({ x: x.get(), y: y.get() });
      }}
      style={{ x, y, zIndex: z, width: 238 }}
      className="absolute"
    >
      <div className="glass-panel grain-strong overflow-hidden rounded-2xl shadow-widget">
        <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
          <span className="font-mono text-[10px] tracking-[0.18em] text-foreground/70">ANA.EXE</span>
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-hue-green transition-opacity"
              style={{ opacity: live ? 0.9 : 0.25 }}
            />
            <span className="font-mono text-[9px] text-muted-foreground">running</span>
          </span>
        </div>

        <div className="px-3 pt-3">
          {/* PHOTO PLACEHOLDER — vertical editorial crop */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[oklch(1_0_0_/_0.14)] bg-[oklch(0.22_0.014_265)]">
            <div
              className="absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(120% 90% at 30% 15%, oklch(0.42 0.05 250 / 0.55), transparent 70%), radial-gradient(90% 70% at 80% 90%, oklch(0.5 0.08 40 / 0.35), transparent 70%)",
              }}
            />
            <div className="grain absolute inset-0" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
              <span className="font-mono text-[9.5px] tracking-[0.16em] text-foreground/55">
                [ photo.jpg ]
              </span>
              <span className="max-w-[80%] font-mono text-[8.5px] leading-relaxed text-muted-foreground">
                espaço reservado para uma foto com flash
              </span>
            </div>
            <span className="absolute right-2 bottom-2 rotate-[-2deg] font-mono text-[8px] tracking-widest text-cream/60">
              04:12 AM
            </span>
          </div>

          <div className="pt-3 pb-1">
            <h2 className="font-display text-[22px] leading-none text-cream">Ana Letícia</h2>
            <p className="label-mono pt-1.5">Product Designer · UX/UI</p>
            <p className="pt-2 text-[12px] leading-relaxed text-foreground/75 italic">
              &ldquo;guardo tudo em pastas e ainda perco os arquivos.&rdquo;
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-border px-3 py-2">
          <button
            type="button"
            data-cursor="item"
            onClick={(e) => {
              const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
              onAbout({ x: r.left, y: r.top, w: r.width, h: r.height });
            }}
            className="flex-1 rounded-md border border-[oklch(1_0_0_/_0.16)] bg-[oklch(1_0_0_/_0.04)] px-2 py-1.5 font-mono text-[10.5px] tracking-wider text-foreground/90 transition-colors hover:bg-[oklch(0.6_0.14_250_/_0.24)]"
          >
            About me
          </button>
          <motion.span
            animate={reduced ? {} : { opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 3.4, repeat: Infinity }}
            className="font-mono text-[9px] text-muted-foreground"
            aria-hidden="true"
          >
            ·_·
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
