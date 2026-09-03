import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Discrete custom cursor: a small ring that tightens over interactive things. */
export function Cursor({ enabled }: { enabled: boolean }) {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 900, damping: 40, mass: 0.25 });
  const y = useSpring(my, { stiffness: 900, damping: 40, mass: 0.25 });
  const [mode, setMode] = useState<"idle" | "item" | "text">("idle");

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      const el = e.target as HTMLElement | null;
      if (el?.closest("[data-cursor='item']")) setMode("item");
      else if (el?.closest("button, a, input, [role='menuitem']")) setMode("text");
      else setMode("idle");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, mx, my]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
      >
        <motion.div
          animate={{
            width: mode === "item" ? 26 : mode === "text" ? 16 : 20,
            height: mode === "item" ? 26 : mode === "text" ? 16 : 20,
            opacity: mode === "idle" ? 0.5 : 0.9,
          }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/70"
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ x: mx, y: my }}
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
      >
        <div className="h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream" />
      </motion.div>
    </>
  );
}
