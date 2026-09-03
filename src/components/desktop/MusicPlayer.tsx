import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Props {
  pos: { x: number; y: number };
  bounds: { w: number; h: number };
  draggable: boolean;
  z: number;
  reduced: boolean;
  onMove: (pos: { x: number; y: number }) => void;
}

/**
 * Discrete desktop music widget.
 * To wire a real track: drop an mp3 in public/ and point AUDIO_SRC at it —
 * the transport below already drives an <audio> element when present.
 */
const AUDIO_SRC: string | null = null;

const TRACK = {
  title: "faixa_sem_nome_03",
  artist: "playlist: 3h da manhã",
  duration: 214,
};

export function MusicPlayer({ pos, bounds, draggable, z, reduced, onMove }: Props) {
  const x = useMotionValue(pos.x);
  const y = useMotionValue(pos.y);
  const dragging = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(37);

  useEffect(() => {
    if (dragging.current) return;
    x.set(pos.x);
    y.set(pos.y);
  }, [pos.x, pos.y, x, y]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setT((v) => (v + 1) % TRACK.duration), 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  const toggle = () => {
    const next = !playing;
    setPlaying(next);
    const a = audioRef.current;
    if (a) next ? void a.play().catch(() => setPlaying(false)) : a.pause();
  };

  const pct = (t / TRACK.duration) * 100;
  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <motion.div
      drag={draggable}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: 4,
        top: 4,
        right: Math.max(4, bounds.w - 226),
        bottom: Math.max(4, bounds.h - 110),
      }}
      onDragStart={() => (dragging.current = true)}
      onDragEnd={() => {
        dragging.current = false;
        onMove({ x: x.get(), y: y.get() });
      }}
      style={{ x, y, zIndex: z, width: 220 }}
      className="absolute"
    >
      <div className="glass-panel grain flex gap-2.5 rounded-xl p-2.5 shadow-widget">
        {AUDIO_SRC && <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" />}
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[oklch(1_0_0_/_0.14)]">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.32 0.05 250), oklch(0.24 0.03 30) 60%, oklch(0.2 0.014 265))",
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={reduced || !playing ? {} : { rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border border-[oklch(0.9_0.02_85_/_0.35)]"
          >
            <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream/60" />
          </motion.div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[11px] text-foreground/90">{TRACK.title}</p>
          <p className="truncate font-mono text-[9px] tracking-wide text-muted-foreground">
            {TRACK.artist}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              data-cursor="item"
              onClick={toggle}
              aria-label={playing ? "Pausar" : "Tocar"}
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[oklch(1_0_0_/_0.2)] transition-colors hover:bg-[oklch(1_0_0_/_0.1)]"
            >
              <span className="font-mono text-[9px] text-foreground/85">{playing ? "❚❚" : "▶"}</span>
            </button>
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[oklch(1_0_0_/_0.12)]">
              <div
                className="h-full rounded-full bg-cream/70 transition-[width] duration-1000"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-mono text-[8.5px] text-muted-foreground">{fmt(t)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
