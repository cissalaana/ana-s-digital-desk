import { useEffect, useState } from "react";

interface Props {
  openCount: number;
  discovered: number;
  totalSecrets: number;
  soundOn: boolean;
  onToggleSound: () => void;
}

export function TopBar({ openCount, discovered, totalSecrets, soundOn, onToggleSound }: Props) {
  const [now, setNow] = useState<string>("--:--");

  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="relative z-[7000] flex h-8 items-center gap-3 border-b border-[oklch(1_0_0_/_0.07)] bg-[oklch(0.13_0.014_265_/_0.62)] px-3 backdrop-blur-md">
      <span className="font-display text-[15px] leading-none text-cream/90">Ana&rsquo;s Desktop</span>
      <span className="label-mono hidden sm:inline">design · ux/ui</span>

      <div className="ml-auto flex items-center gap-3">
        <span className="label-mono hidden md:inline">{openCount} open</span>
        <span
          className="label-mono"
          title="coisas que você encontrou por aqui"
        >
          {discovered}/{totalSecrets} found
        </span>
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          className="label-mono rounded px-1.5 py-0.5 transition-colors hover:bg-[oklch(1_0_0_/_0.08)]"
          title="pequenos cliques de interface (desligados por padrão)"
        >
          {soundOn ? "sound on" : "sound off"}
        </button>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-hue-green/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-hue-yellow/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(1_0_0_/_0.2)]" />
        </span>
        <time className="font-mono text-[11px] tracking-wider text-foreground/85">{now}</time>
      </div>
    </header>
  );
}
