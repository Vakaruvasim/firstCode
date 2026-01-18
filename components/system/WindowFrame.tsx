"use client";

import React from "react";
import type { Rect, WindowModel } from "@lib/types";
import { cn, clamp } from "@lib/utils";
import { useSystemStore } from "@store/systemStore";
import { useViewport } from "@components/system/useViewport";

type Props = {
  win: WindowModel;
  children: React.ReactNode;
};

export default function WindowFrame({ win, children }: Props) {
  const focusWindow = useSystemStore((s) => s.focusWindow);
  const closeWindow = useSystemStore((s) => s.closeWindow);
  const minimizeWindow = useSystemStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useSystemStore((s) => s.toggleMaximizeWindow);
  const setWindowRect = useSystemStore((s) => s.setWindowRect);
  const closeContextMenu = useSystemStore((s) => s.closeContextMenu);
  const viewport = useViewport();

  const dragRef = React.useRef<{
    start: { x: number; y: number };
    rect: Rect;
    active: boolean;
  } | null>(null);

  const onTitlePointerDown = (e: React.PointerEvent) => {
    if (win.isMaximized) return;
    e.stopPropagation();
    closeContextMenu();
    focusWindow(win.id);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      start: { x: e.clientX, y: e.clientY },
      rect: win.rect,
      active: true,
    };
    document.body.classList.add("no-select");
  };

  const onTitlePointerMove = (e: React.PointerEvent) => {
    const st = dragRef.current;
    if (!st?.active) return;

    const dx = e.clientX - st.start.x;
    const dy = e.clientY - st.start.y;

    const next: Rect = {
      ...st.rect,
      x: clamp(st.rect.x + dx, 0, Math.max(0, viewport.w - st.rect.w)),
      y: clamp(st.rect.y + dy, 28, Math.max(28, viewport.h - 120)),
    };
    setWindowRect(win.id, next);
  };

  const onTitlePointerUp = (e: React.PointerEvent) => {
    const st = dragRef.current;
    if (!st) return;
    dragRef.current = { ...st, active: false };
    document.body.classList.remove("no-select");
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const style: React.CSSProperties = {
    left: win.rect.x,
    top: win.rect.y,
    width: win.rect.w,
    height: win.rect.h,
    zIndex: win.z,
  };

  return (
    <div
      className={cn(
        "absolute rounded-xl shadow-window",
        "bg-black/35 backdrop-blur-xl",
        "border border-white/15",
        win.isFocused ? "ring-1 ring-white/20" : "opacity-95"
      )}
      style={style}
      role="dialog"
      aria-label={`${win.title} window`}
      onPointerDown={(e) => {
        e.stopPropagation();
        closeContextMenu();
        focusWindow(win.id);
      }}
    >
      <div
        className={cn(
          "flex h-9 items-center justify-between",
          "rounded-t-xl px-3",
          "bg-white/5"
        )}
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={onTitlePointerUp}
        aria-label="Window title bar"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="h-3 w-3 rounded-full bg-[#ff5f57] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(win.id);
            }}
            aria-label="Close window"
          />
          <button
            type="button"
            className="h-3 w-3 rounded-full bg-[#febc2e] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(win.id);
            }}
            aria-label="Minimize window"
          />
          <button
            type="button"
            className="h-3 w-3 rounded-full bg-[#28c840] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeWindow(win.id, viewport);
            }}
            aria-label={win.isMaximized ? "Restore window" : "Maximize window"}
          />
        </div>
        <div className="select-none text-xs font-medium text-white/85">
          {win.title}
        </div>
        <div className="w-20" />
      </div>

      <div className="h-[calc(100%-36px)] overflow-hidden rounded-b-xl">
        {children}
      </div>
    </div>
  );
}

