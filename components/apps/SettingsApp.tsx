"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import { WALLPAPERS } from "@lib/wallpapers";
import { cn } from "@lib/utils";

export default function SettingsApp({ windowId }: { windowId: string }) {
  const wallpaperId = useSystemStore((s) => s.wallpaperId);
  const setWallpaper = useSystemStore((s) => s.setWallpaper);
  const dockMagnification = useSystemStore((s) => s.dockMagnification);
  const toggleDockMagnification = useSystemStore((s) => s.toggleDockMagnification);
  const resetSystem = useSystemStore((s) => s.resetSystem);
  const setWindowTitle = useSystemStore((s) => s.setWindowTitle);

  React.useEffect(() => {
    setWindowTitle(windowId, "Settings");
  }, [setWindowTitle, windowId]);

  return (
    <div className="h-full overflow-auto p-4">
      <div className="text-base font-semibold text-white/90">Settings</div>
      <div className="mt-1 text-sm text-white/70">
        A few system toggles for the demo.
      </div>

      <section className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">Wallpaper</div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {WALLPAPERS.map((w) => (
            <button
              key={w.id}
              type="button"
              className={cn(
                "rounded-xl border p-3 text-left",
                "focus-visible:ring-2 focus-visible:ring-white/70",
                w.id === wallpaperId
                  ? "border-white/40 bg-white/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              )}
              onClick={() => setWallpaper(w.id)}
              aria-label={`Set wallpaper ${w.name}`}
            >
              <div className={cn("h-12 w-full rounded-lg", w.className)} />
              <div className="mt-2 text-xs font-medium text-white/90">{w.name}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">Dock</div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-sm text-white/90">Magnification</div>
            <div className="text-xs text-white/60">Scale icons on hover</div>
          </div>
          <button
            type="button"
            className={cn(
              "rounded-xl px-3 py-2 text-xs",
              "focus-visible:ring-2 focus-visible:ring-white/70",
              dockMagnification ? "bg-white/20" : "bg-white/10 hover:bg-white/15"
            )}
            onClick={toggleDockMagnification}
            aria-label="Toggle dock magnification"
          >
            {dockMagnification ? "On" : "Off"}
          </button>
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">System</div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-sm text-white/90">Reset</div>
            <div className="text-xs text-white/60">
              Clears localStorage and reloads
            </div>
          </div>
          <button
            type="button"
            className="rounded-xl bg-red-500/20 px-3 py-2 text-xs text-red-100 hover:bg-red-500/25 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={resetSystem}
            aria-label="Reset system"
          >
            Reset
          </button>
        </div>
      </section>
    </div>
  );
}

