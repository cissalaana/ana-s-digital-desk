import type { ItemDef } from "@/lib/desktop/types";

interface GlyphProps {
  item: ItemDef;
  color: string;
  className?: string;
}

/** Hand-built folder shape — soft, slightly imperfect, not a library icon. */
function FolderGlyph({ color, empty }: { color: string; empty?: boolean | undefined }) {
  return (
    <svg viewBox="0 0 64 52" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`fg-${color.replace(/\W/g, "")}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path
        d="M4 12c0-3 1.6-4.6 4.4-4.6h14.3c1.7 0 2.6.5 3.6 1.7l2.5 3c.9 1 1.7 1.4 3 1.4h20.4c2.8 0 4.4 1.6 4.4 4.5v2.4H4Z"
        fill={color}
        opacity="0.78"
      />
      <path
        d="M4 17.4h51.6c2.9 0 4.4 1.6 4.4 4.6v20.6c0 3-1.5 4.6-4.4 4.6H8.4C5.5 47.2 4 45.6 4 42.6Z"
        fill={`url(#fg-${color.replace(/\W/g, "")})`}
      />
      <path
        d="M4 17.4h51.6c2.9 0 4.4 1.6 4.4 4.6v20.6c0 3-1.5 4.6-4.4 4.6H8.4C5.5 47.2 4 45.6 4 42.6Z"
        fill="none"
        stroke="oklch(1 0 0 / 0.22)"
        strokeWidth="0.8"
      />
      {!empty && (
        <g opacity="0.35">
          <rect x="12" y="23" width="18" height="1.4" rx="0.7" fill="oklch(0.12 0.014 265)" />
          <rect x="12" y="27.5" width="11" height="1.4" rx="0.7" fill="oklch(0.12 0.014 265)" />
        </g>
      )}
    </svg>
  );
}

function FileGlyph({ color, kind }: { color: string; kind?: string | undefined }) {
  const tag = kind === "pdf" ? "PDF" : kind === "fig" ? "FIG" : kind === "img" ? "PNG" : "TXT";
  return (
    <svg viewBox="0 0 52 62" className="h-full w-full" aria-hidden="true">
      <path
        d="M8 4h24l14 13.5V54c0 2.6-1.4 4-4 4H12c-2.6 0-4-1.4-4-4V8c0-2.6 1.4-4 4-4Z"
        fill="oklch(0.93 0.015 85)"
        opacity="0.92"
      />
      <path d="M32 4 46 17.5H35.5c-2.4 0-3.5-1.2-3.5-3.6Z" fill="oklch(0.72 0.012 265)" />
      <g opacity="0.5">
        <rect x="15" y="26" width="22" height="1.6" rx="0.8" fill="oklch(0.3 0.012 265)" />
        <rect x="15" y="31" width="18" height="1.6" rx="0.8" fill="oklch(0.3 0.012 265)" />
        <rect x="15" y="36" width="20" height="1.6" rx="0.8" fill="oklch(0.3 0.012 265)" />
      </g>
      <rect x="14" y="44" width="24" height="10" rx="2" fill={color} opacity="0.9" />
      <text
        x="26"
        y="51.4"
        textAnchor="middle"
        fontSize="6.4"
        fontFamily="IBM Plex Mono, monospace"
        fill="oklch(0.14 0.014 265)"
        letterSpacing="0.4"
      >
        {tag}
      </text>
    </svg>
  );
}

function AppMark({ glyph, color }: { glyph?: string | undefined; color: string }) {
  const stroke = color;
  switch (glyph) {
    case "figma":
      return (
        <g stroke={stroke} strokeWidth="2.4" fill="none">
          <circle cx="26" cy="18" r="6" />
          <circle cx="26" cy="32" r="6" fill={stroke} fillOpacity="0.25" />
          <path d="M20 44a6 6 0 0 1 6-6v12a6 6 0 0 1-6-6Z" fill={stroke} fillOpacity="0.5" />
        </g>
      );
    case "ps":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.6">
          <path d="M18 44V18h9a7 7 0 0 1 0 14h-9" />
          <path d="M36 40c3 2.6 10 2 10-2.4 0-4.4-9-3-9-7 0-3.6 6-4.4 9-2" />
        </g>
      );
    case "ai":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.6">
          <path d="M16 44 27 18l11 26" />
          <path d="M21 35h12" />
          <path d="M46 44V27" />
          <circle cx="46" cy="20" r="1.6" fill={stroke} />
        </g>
      );
    case "canva":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.6">
          <circle cx="31" cy="31" r="14" />
          <path d="M38 25c-4-4-12-2-12 6s8 10 12 6" />
        </g>
      );
    case "figjam":
      return (
        <g stroke={stroke} strokeWidth="2.4" fill="none">
          <path d="M18 40c6-16 20-16 26 0" />
          <circle cx="24" cy="22" r="3" fill={stroke} fillOpacity="0.4" />
          <circle cx="38" cy="22" r="3" />
          <path d="M18 45h26" />
        </g>
      );
    case "blender":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <circle cx="33" cy="32" r="11" />
          <path d="M14 26h16l-6-7" />
          <circle cx="33" cy="32" r="4" fill={stroke} fillOpacity="0.4" />
        </g>
      );
    case "code":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.6" strokeLinecap="round">
          <path d="M24 22 14 32l10 10" />
          <path d="M40 22l10 10-10 10" />
          <path d="M35 19 29 45" />
        </g>
      );
    case "git":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <circle cx="22" cy="22" r="4" />
          <circle cx="42" cy="22" r="4" />
          <circle cx="32" cy="43" r="4" />
          <path d="M22 26v4c0 4 4 5 10 5s10-1 10-5v-4" />
        </g>
      );
    case "lovable":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4">
          <path
            d="M32 45s-14-8.6-14-17.4A7.6 7.6 0 0 1 32 23a7.6 7.6 0 0 1 14 4.6C46 36.4 32 45 32 45Z"
            fill={stroke}
            fillOpacity="0.22"
          />
        </g>
      );
    default:
      return <circle cx="32" cy="32" r="9" fill="none" stroke={stroke} strokeWidth="2.4" />;
  }
}

function AppGlyph({ glyph, color }: { glyph?: string | undefined; color: string }) {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect
        x="5"
        y="5"
        width="54"
        height="54"
        rx="15"
        fill="oklch(0.2 0.014 265)"
        stroke="oklch(1 0 0 / 0.14)"
      />
      <rect x="5" y="5" width="54" height="27" rx="15" fill="oklch(1 0 0 / 0.035)" />
      <AppMark glyph={glyph} color={color} />
    </svg>
  );
}

function TrashGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 62" className="h-full w-full" aria-hidden="true">
      <path d="M12 18h32l-3 34c-.2 3-1.7 4.4-4.4 4.4H19.4c-2.7 0-4.2-1.4-4.4-4.4Z" fill={color} opacity="0.4" />
      <path
        d="M12 18h32l-3 34c-.2 3-1.7 4.4-4.4 4.4H19.4c-2.7 0-4.2-1.4-4.4-4.4Z"
        fill="none"
        stroke="oklch(0.9 0.02 85 / 0.5)"
        strokeWidth="1.4"
      />
      <path d="M8 14h40" stroke="oklch(0.9 0.02 85 / 0.7)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M22 14V9c0-1.4.8-2.2 2.2-2.2h7.6c1.4 0 2.2.8 2.2 2.2v5" stroke="oklch(0.9 0.02 85 / 0.6)" strokeWidth="1.8" fill="none" />
      <g stroke="oklch(0.9 0.02 85 / 0.32)" strokeWidth="1.6">
        <path d="M23 28v20M33 28v20" />
      </g>
    </svg>
  );
}

export function ItemGlyph({ item, color, className }: GlyphProps) {
  return (
    <div className={className}>
      {item.kind === "folder" && <FolderGlyph color={color} empty={item.secret} />}
      {item.kind === "file" && <FileGlyph color={color} kind={item.glyph} />}
      {item.kind === "app" && <AppGlyph glyph={item.glyph} color={color} />}
      {item.kind === "trash" && <TrashGlyph color={color} />}
    </div>
  );
}
