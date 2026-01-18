"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import type { AppId } from "@lib/types";
import { WALLPAPERS } from "@lib/wallpapers";
import { cn } from "@lib/utils";

function MenuItem({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={cn(
        "w-full rounded-md px-3 py-2 text-left text-xs",
        "hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default function ContextMenu() {
  const menu = useSystemStore((s) => s.contextMenu);
  const close = useSystemStore((s) => s.closeContextMenu);
  const finderCreateFolder = useSystemStore((s) => s.finderCreateFolder);
  const openModal = useSystemStore((s) => s.openModal);
  const setWallpaper = useSystemStore((s) => s.setWallpaper);
  const openApp = useSystemStore((s) => s.openApp);
  const closeApp = useSystemStore((s) => s.closeApp);

  if (!menu) return null;

  const style: React.CSSProperties = {
    left: menu.x,
    top: menu.y,
  };

  const dockId = menu.dockAppId as AppId | undefined;

  return (
    <div
      className="absolute inset-0 z-[70]"
      aria-label="Context menu overlay"
      onPointerDown={(e) => {
        e.stopPropagation();
        close();
      }}
    >
      <div
        className={cn(
          "absolute min-w-52 animate-pop rounded-xl",
          "bg-black/55 backdrop-blur-xl",
          "border border-white/15 shadow-window",
          "p-1"
        )}
        style={style}
        role="menu"
        aria-label="Context menu"
        onPointerDown={(e) => e.stopPropagation()}
      >
        {menu.kind === "desktop" ? (
          <>
            <MenuItem
              onClick={() => {
                finderCreateFolder(undefined, "Desktop");
                close();
              }}
            >
              New Folder
            </MenuItem>

            <div className="my-1 h-px bg-white/10" />

            <div className="px-3 py-1 text-[10px] uppercase tracking-wide text-white/60">
              Wallpaper
            </div>
            {WALLPAPERS.map((w) => (
              <MenuItem
                key={w.id}
                onClick={() => {
                  setWallpaper(w.id);
                  close();
                }}
              >
                {w.name}
              </MenuItem>
            ))}

            <div className="my-1 h-px bg-white/10" />

            <MenuItem
              onClick={() => {
                openModal("about");
                close();
              }}
            >
              About
            </MenuItem>
          </>
        ) : (
          <>
            <MenuItem
              onClick={() => {
                if (dockId) openApp(dockId);
                close();
              }}
            >
              Open
            </MenuItem>
            <MenuItem
              onClick={() => {
                if (dockId) closeApp(dockId);
                close();
              }}
            >
              Close
            </MenuItem>
          </>
        )}
      </div>
    </div>
  );
}
