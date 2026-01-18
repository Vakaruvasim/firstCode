"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import FinderIcon from "@components/icons/FinderIcon";
import SafariIcon from "@components/icons/SafariIcon";
import NotesIcon from "@components/icons/NotesIcon";
import TerminalIcon from "@components/icons/TerminalIcon";
import SettingsIcon from "@components/icons/SettingsIcon";
import { cn } from "@lib/utils";
import type { AppId } from "@lib/types";

function DockIcon({ appId, className }: { appId: AppId; className?: string }) {
  switch (appId) {
    case "finder":
      return <FinderIcon className={className} />;
    case "safari":
      return <SafariIcon className={className} />;
    case "notes":
      return <NotesIcon className={className} />;
    case "terminal":
      return <TerminalIcon className={className} />;
    case "settings":
      return <SettingsIcon className={className} />;
    default:
      return <SettingsIcon className={className} />;
  }
}

export default function Dock() {
  const apps = useSystemStore((s) => s.dockApps);
  const windows = useSystemStore((s) => s.windows);
  const openApp = useSystemStore((s) => s.openApp);
  const dockMagnification = useSystemStore((s) => s.dockMagnification);
  const setContextMenu = useSystemStore((s) => s.setContextMenu);

  const isOpen = (appId: AppId) => windows.some((w) => w.appId === appId);
  const isMinimized = (appId: AppId) =>
    windows.some((w) => w.appId === appId && w.isMinimized);

  return (
    <footer
      className="absolute inset-x-0 bottom-2 z-50 flex justify-center"
      aria-label="Dock"
    >
      <div className="flex items-end gap-2 rounded-2xl bg-black/35 px-3 py-2 shadow-window backdrop-blur-md">
        {apps.map((a) => {
          const open = isOpen(a.appId);
          const minimized = isMinimized(a.appId);
          return (
            <div key={a.appId} className="flex flex-col items-center gap-1">
              <button
                type="button"
                className={cn(
                  "group relative flex h-12 w-12 items-center justify-center rounded-xl",
                  "bg-white/10 hover:bg-white/15",
                  "focus-visible:ring-2 focus-visible:ring-white/80",
                  dockMagnification && "transition-transform duration-150",
                  dockMagnification && "hover:scale-125"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  openApp(a.appId);
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setContextMenu({
                    kind: "dock",
                    x: e.clientX,
                    y: e.clientY,
                    dockAppId: a.appId,
                  });
                }}
                aria-label={`${a.label} (Dock)`}
                title={a.label}
              >
                <DockIcon appId={a.appId} className="h-7 w-7 text-white/90" />

                {open && (
                  <span
                    className="absolute -bottom-1 h-1 w-1 rounded-full bg-white/80"
                    aria-label={minimized ? "Minimized" : "Running"}
                  />
                )}
              </button>

              <div className="sr-only">
                {open ? "running" : "not running"}
              </div>
            </div>
          );
        })}

      </div>
    </footer>
  );
}
