"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import { wallpaperById } from "@lib/wallpapers";
import MenuBar from "@components/system/MenuBar";
import Dock from "@components/system/Dock";
import Desktop from "@components/system/Desktop";
import WindowManager from "@components/system/WindowManager";
import ContextMenu from "@components/system/ContextMenu";
import ModalHost from "@components/system/ModalHost";
import SmallScreenHint from "@components/system/SmallScreenHint";

export default function MacEmulator() {
  const wallpaperId = useSystemStore((s) => s.wallpaperId);
  const closeContextMenu = useSystemStore((s) => s.closeContextMenu);
  const setSelectedDesktopIcon = useSystemStore((s) => s.setSelectedDesktopIcon);
  const wallpaper = wallpaperById(wallpaperId);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContextMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeContextMenu]);

  return (
    <main
      className={
        "relative h-dvh w-full overflow-hidden text-white " +
        "bg-black " +
        wallpaper.className
      }
      onPointerDown={() => {
        closeContextMenu();
        setSelectedDesktopIcon(null);
      }}
      aria-label="Desktop environment"
    >
      <SmallScreenHint />
      <MenuBar />
      <Desktop />
      <WindowManager />
      <Dock />
      <ContextMenu />
      <ModalHost />

      {/* Subtle noise overlay for “desktop” feel (original). */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"120\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"2\" stitchTiles=\"stitch\"/></filter><rect width=\"120\" height=\"120\" filter=\"url(%23n)\" opacity=\"0.55\"/></svg>')",
        }}
      />
    </main>
  );
}

