import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ContextMenu, type MenuTarget } from "./ContextMenu";
import { Cursor } from "./Cursor";
import { DesktopIcon } from "./DesktopIcon";
import { Dock } from "./Dock";
import { ItemGlyph } from "./Glyphs";
import { MusicPlayer } from "./MusicPlayer";
import { PersonalWidget } from "./PersonalWidget";
import { TopBar } from "./TopBar";
import { Window } from "./Window";
import { getWindowContent, SECRET_KEYS } from "./content";
import { DesktopContext } from "./context";
import wallpaperUrl from "@/assets/wallpaper.jpg";
import {
  ACCENT_VALUES,
  DEFAULT_POSITIONS,
  DESKTOP_ITEM_IDS,
  DOCK_IDS,
  ITEMS,
  MOBILE_ITEM_IDS,
} from "@/lib/desktop/data";
import {
  useHydrated,
  useIsTouchLayout,
  usePersistentState,
  useReducedMotion,
} from "@/lib/desktop/storage";
import type { AccentKey, Vec, WindowState } from "@/lib/desktop/types";

/* ----------------------------- sound synthesis ---------------------------- */

function playTone(freq: number, type: OscillatorType = "sine", duration = 0.08) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    /* AudioContext not allowed or uninitialized */
  }
}

/* -------------------------------- component ------------------------------- */

export function Desktop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const isTouchLayout = useIsTouchLayout();
  const reduced = useReducedMotion();

  // Desktop dimensions
  const [bounds, setBounds] = useState<{ w: number; h: number }>({ w: 1280, h: 800 });

  useEffect(() => {
    const updateBounds = () => {
      if (containerRef.current) {
        setBounds({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight,
        });
      } else {
        setBounds({
          w: window.innerWidth,
          h: Math.max(400, window.innerHeight - 32),
        });
      }
    };
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  // Persistent States
  const [positions, setPositions] = usePersistentState<Record<string, Vec>>(
    "desktop:positions",
    DEFAULT_POSITIONS,
  );
  const [accents, setAccents] = usePersistentState<Record<string, AccentKey>>(
    "desktop:accents",
    {},
  );
  const [customColors, setCustomColors] = usePersistentState<Record<string, string>>(
    "desktop:custom-colors",
    {},
  );
  const [discovered, setDiscovered] = usePersistentState<string[]>(
    "desktop:discovered",
    [],
  );
  const [soundOn, setSoundOn] = usePersistentState<boolean>("desktop:sound", false);

  // Selection & Context Menu
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<MenuTarget | null>(null);

  // Windows State
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [topZ, setTopZ] = useState(100);

  // Cursor Reactive Wallpaper effect
  const [cursorPos, setCursorPos] = useState<Vec>({ x: -200, y: -200 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  // Easter Egg discovery
  const discover = useCallback(
    (label: string) => {
      setDiscovered((prev) => {
        if (prev.includes(label)) return prev;
        if (soundOn) {
          playTone(523.25, "sine", 0.09);
          setTimeout(() => playTone(783.99, "sine", 0.16), 90);
        }
        return [...prev, label];
      });
    },
    [soundOn, setDiscovered],
  );

  // Open / Focus window
  const openItem = useCallback(
    (id: string, rect?: { x: number; y: number; w: number; h: number }) => {
      if (soundOn) playTone(440, "triangle", 0.05);

      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id);
        const nextZ = topZ + 1;
        setTopZ(nextZ);

        if (existing) {
          // If already open, unminimize and bring to top
          return prev.map((w) =>
            w.id === id
              ? {
                  ...w,
                  minimized: false,
                  z: nextZ,
                  origin: rect ?? w.origin,
                }
              : w,
          );
        }

        // New window
        const item = ITEMS[id];
        const defaultW = Math.min(item?.size?.w ?? 700, Math.max(300, bounds.w - 32));
        const defaultH = Math.min(item?.size?.h ?? 500, Math.max(260, bounds.h - 60));
        const count = prev.length;
        const offsetX = Math.min(160, (count * 24) % 180);
        const offsetY = Math.min(120, (count * 24) % 150);

        const x = Math.max(
          12,
          Math.min(bounds.w - defaultW - 12, Math.floor((bounds.w - defaultW) / 2) + offsetX - 40),
        );
        const y = Math.max(
          16,
          Math.min(bounds.h - defaultH - 44, Math.floor((bounds.h - defaultH) / 2) + offsetY - 20),
        );

        const newWin: WindowState = {
          id,
          z: nextZ,
          minimized: false,
          maximized: false,
          pos: { x, y },
          size: { w: defaultW, h: defaultH },
          origin: rect ?? { x: bounds.w / 2, y: bounds.h / 2, w: 40, h: 40 },
        };

        return [...prev, newWin];
      });
    },
    [bounds, soundOn, topZ],
  );

  // Close window
  const closeItem = useCallback(
    (id: string) => {
      if (soundOn) playTone(330, "triangle", 0.04);
      setWindows((prev) => prev.filter((w) => w.id !== id));
    },
    [soundOn],
  );

  // Focus window
  const focusWindow = useCallback(
    (id: string) => {
      setTopZ((cur) => {
        const next = cur + 1;
        setWindows((prev) =>
          prev.map((w) => (w.id === id ? { ...w, z: next, minimized: false } : w)),
        );
        return next;
      });
    },
    [],
  );

  // Minimize window
  const minimizeWindow = useCallback(
    (id: string) => {
      if (soundOn) playTone(280, "sine", 0.04);
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
      );
    },
    [soundOn],
  );

  // Toggle maximize
  const toggleMaximize = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)),
    );
  }, []);

  // Move window
  const moveWindow = useCallback((id: string, pos: Vec) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, pos } : w)),
    );
  }, []);

  // Update icon / widget position
  const moveIcon = useCallback(
    (id: string, pos: Vec) => {
      setPositions((prev) => ({ ...prev, [id]: pos }));
    },
    [setPositions],
  );

  // Organize desktop icons neatly in a grid
  const organizeDesktop = useCallback(() => {
    if (soundOn) playTone(600, "sine", 0.06);
    const newPositions: Record<string, Vec> = {};
    const startX = 36;
    const startY = 48;
    const stepX = 108;
    const stepY = 104;

    let col = 0;
    let row = 0;
    const maxRows = Math.max(3, Math.floor((bounds.h - 120) / stepY));

    for (const id of DESKTOP_ITEM_IDS) {
      newPositions[id] = {
        x: startX + col * stepX,
        y: startY + row * stepY,
      };
      row++;
      if (row >= maxRows) {
        row = 0;
        col++;
      }
    }
    setPositions((prev) => ({ ...prev, ...newPositions }));
  }, [bounds.h, soundOn, setPositions]);

  // Reset desktop icons and customizations
  const resetDesktop = useCallback(() => {
    if (soundOn) playTone(440, "sine", 0.08);
    setPositions(DEFAULT_POSITIONS);
    setAccents({});
    setCustomColors({});
  }, [soundOn, setPositions, setAccents, setCustomColors]);

  // Context value for DesktopContext
  const contextValue = useMemo(
    () => ({
      openItem,
      closeItem,
      discover,
      discovered,
    }),
    [openItem, closeItem, discover, discovered],
  );

  // Open windows IDs for Dock
  const openIds = useMemo(() => windows.map((w) => w.id), [windows]);

  // Toggle dock item: if already open and focused, toggle minimize; otherwise open/focus
  const handleDockOpen = useCallback(
    (id: string, rect: { x: number; y: number; w: number; h: number }) => {
      const existing = windows.find((w) => w.id === id);
      if (existing && !existing.minimized && existing.z === topZ) {
        minimizeWindow(id);
      } else {
        openItem(id, rect);
      }
    },
    [windows, topZ, minimizeWindow, openItem],
  );

  // Context menu handlers
  const handleDesktopContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      itemId: null,
      name: "Desktop",
      x: Math.min(e.clientX, bounds.w - 230),
      y: Math.min(e.clientY, bounds.h - 220),
    });
  };

  const handleIconContextMenu = (id: string, name: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      itemId: id,
      name,
      x: Math.min(e.clientX, bounds.w - 230),
      y: Math.min(e.clientY, bounds.h - 220),
    });
  };

  return (
    <DesktopContext.Provider value={contextValue}>
      <div
        className={`relative flex h-screen w-screen flex-col overflow-hidden select-none ${
          !isTouchLayout && !reduced ? "no-native-cursor" : ""
        }`}
        style={{ backgroundColor: "var(--ink)" }}
        onPointerMove={handlePointerMove}
      >
        {/* Custom cursor */}
        <Cursor enabled={!isTouchLayout && !reduced} />

        {/* Top bar with clock, stats and sound toggle */}
        <TopBar
          openCount={windows.filter((w) => !w.minimized).length}
          discovered={discovered.length}
          totalSecrets={SECRET_KEYS.length}
          soundOn={soundOn}
          onToggleSound={() => setSoundOn((v) => !v)}
        />

        {/* Desktop Surface Area */}
        <main
          ref={containerRef}
          onContextMenu={handleDesktopContextMenu}
          onClick={() => {
            setSelectedId(null);
            setContextMenu(null);
          }}
          className="relative flex-1 overflow-hidden"
        >
          {/* Wallpaper background image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 pointer-events-none"
            style={{
              backgroundImage: `url(${wallpaperUrl})`,
              filter: "brightness(0.38) contrast(1.12) saturate(0.95)",
            }}
          />

          {/* Film grain and atmospheric tint */}
          <div
            className="grain pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(130% 90% at 50% 10%, transparent 40%, oklch(0.12 0.014 265 / 0.85) 100%)",
            }}
          />

          {/* Easter Egg: Wallpaper spotlight reacting to cursor */}
          {!isTouchLayout && !reduced && (
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(550px circle at ${cursorPos.x}px ${cursorPos.y}px, oklch(0.6 0.14 250 / 0.16), transparent 75%)`,
              }}
            />
          )}

          {/* Easter Egg: Secret wallpaper interactive dot */}
          <button
            type="button"
            data-cursor="item"
            onClick={(e) => {
              e.stopPropagation();
              discover("wallpaper-dot");
            }}
            title={
              discovered.includes("wallpaper-dot")
                ? "✦ Wallpaper secret encontrado!"
                : "✦"
            }
            aria-label="Ponto secreto do wallpaper"
            className="group absolute top-[44%] left-[64%] -translate-x-1/2 -translate-y-1/2 p-3 transition-transform hover:scale-125"
          >
            <span
              className={`block h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                discovered.includes("wallpaper-dot")
                  ? "bg-hue-yellow/80 shadow-[0_0_8px_var(--hue-yellow)]"
                  : "bg-cream/25 group-hover:bg-cream/80 group-hover:shadow-[0_0_6px_var(--cream)]"
              }`}
            />
            {discovered.includes("wallpaper-dot") && (
              <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[8.5px] tracking-wider text-muted-foreground opacity-70">
                04:12 AM
              </span>
            )}
          </button>

          {/* Desktop Content: Mobile Grid vs Absolute Desktop Surface */}
          {isTouchLayout ? (
            <div className="relative z-10 flex h-full flex-col overflow-y-auto px-4 pt-3 pb-24">
              <div className="mb-3 rounded-lg border border-border bg-[oklch(0.18_0.014_265_/_0.65)] p-3 backdrop-blur-md">
                <p className="font-display text-[18px] text-cream">Ana Letícia</p>
                <p className="label-mono pt-0.5">Product Designer · UX/UI</p>
                <p className="pt-1.5 text-[12px] text-foreground/75 leading-relaxed">
                  Toque em qualquer ícone abaixo para explorar cases, arquivos e apps.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {MOBILE_ITEM_IDS.map((id) => {
                  const item = ITEMS[id];
                  if (!item) return null;
                  const color =
                    customColors[id] ?? ACCENT_VALUES[accents[id] ?? item.accent];
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={(e) => {
                        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        openItem(id, { x: r.left, y: r.top, w: r.width, h: r.height });
                      }}
                      className="flex flex-col items-center gap-1.5 rounded-xl border border-transparent bg-[oklch(1_0_0_/_0.03)] p-2.5 transition-colors active:bg-[oklch(1_0_0_/_0.08)] active:border-border"
                    >
                      <div className="h-11 w-11">
                        <ItemGlyph item={item} color={color} className="h-full w-full" />
                      </div>
                      <span className="w-full truncate text-center font-mono text-[10px] text-foreground/85">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Icons */}
              {hydrated &&
                DESKTOP_ITEM_IDS.map((id) => {
                  const item = ITEMS[id];
                  if (!item) return null;
                  const pos = positions[id] ?? DEFAULT_POSITIONS[id] ?? { x: 40, y: 80 };
                  return (
                    <DesktopIcon
                      key={id}
                      item={item}
                      accent={accents[id] ?? item.accent}
                      customColor={customColors[id]}
                      pos={pos}
                      selected={selectedId === id}
                      bounds={bounds}
                      draggable={true}
                      reduced={reduced}
                      onSelect={() => setSelectedId(id)}
                      onOpen={(rect) => openItem(id, rect)}
                      onContext={(e) => handleIconContextMenu(id, item.name, e)}
                      onMove={(newPos) => moveIcon(id, newPos)}
                    />
                  );
                })}

              {/* Personal Widget (Ana.exe) */}
              {hydrated && (
                <PersonalWidget
                  pos={
                    positions["widget:personal"] ?? {
                      x: Math.max(16, bounds.w - 262),
                      y: 44,
                    }
                  }
                  bounds={bounds}
                  draggable={true}
                  z={15}
                  reduced={reduced}
                  onMove={(newPos) => moveIcon("widget:personal", newPos)}
                  onAbout={(rect) => openItem("about", rect)}
                />
              )}

              {/* Music Player Widget */}
              {hydrated && (
                <MusicPlayer
                  pos={
                    positions["widget:music"] ?? {
                      x: Math.max(16, bounds.w - 248),
                      y: Math.max(380, bounds.h - 170),
                    }
                  }
                  bounds={bounds}
                  draggable={true}
                  z={15}
                  reduced={reduced}
                  onMove={(newPos) => moveIcon("widget:music", newPos)}
                />
              )}
            </>
          )}

          {/* Windows Layer */}
          <AnimatePresence>
            {windows
              .filter((w) => !w.minimized)
              .map((w) => {
                const item = ITEMS[w.id];
                const title = item?.name ?? w.id;
                const accentColor =
                  customColors[w.id] ??
                  ACCENT_VALUES[accents[w.id] ?? item?.accent ?? "blue"];

                return (
                  <Window
                    key={w.id}
                    state={w}
                    title={title}
                    accentColor={accentColor}
                    bounds={bounds}
                    fullscreen={isTouchLayout}
                    reduced={reduced}
                    onFocus={() => focusWindow(w.id)}
                    onClose={() => closeItem(w.id)}
                    onMinimize={() => minimizeWindow(w.id)}
                    onToggleMaximize={() => toggleMaximize(w.id)}
                    onMove={(pos) => moveWindow(w.id, pos)}
                  >
                    {getWindowContent(w.id)}
                  </Window>
                );
              })}
          </AnimatePresence>

          {/* Dock */}
          <Dock
            ids={DOCK_IDS}
            openIds={openIds}
            accents={accents}
            customColors={customColors}
            reduced={reduced}
            onOpen={handleDockOpen}
          />

          {/* Context Menu */}
          {contextMenu && (
            <ContextMenu
              target={contextMenu}
              onClose={() => setContextMenu(null)}
              onOpen={() => {
                if (contextMenu.itemId) openItem(contextMenu.itemId);
              }}
              onAccent={(accent) => {
                if (contextMenu.itemId) {
                  setAccents((prev) => ({ ...prev, [contextMenu.itemId!]: accent }));
                }
              }}
              onCustomColor={(color) => {
                if (contextMenu.itemId) {
                  setCustomColors((prev) => ({ ...prev, [contextMenu.itemId!]: color }));
                }
              }}
              onOrganize={organizeDesktop}
              onResetDesktop={resetDesktop}
            />
          )}
        </main>
      </div>
    </DesktopContext.Provider>
  );
}

export default Desktop;
