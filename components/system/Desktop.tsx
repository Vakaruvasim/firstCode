"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import TrashIcon from "@components/icons/TrashIcon";
import FolderIcon from "@components/icons/FolderIcon";
import NotesIcon from "@components/icons/NotesIcon";
import { cn } from "@lib/utils";

function iconFor(id: string) {
  switch (id) {
    case "trash":
      return TrashIcon;
    case "notes":
      return NotesIcon;
    case "files":
    default:
      return FolderIcon;
  }
}

export default function Desktop() {
  const icons = useSystemStore((s) => s.desktopIcons);
  const selectedId = useSystemStore((s) => s.selectedDesktopIconId);
  const setSelected = useSystemStore((s) => s.setSelectedDesktopIcon);
  const openApp = useSystemStore((s) => s.openApp);
  const setContextMenu = useSystemStore((s) => s.setContextMenu);

  return (
    <section
      className="absolute inset-0 pt-8"
      aria-label="Desktop"
      onContextMenu={(e) => {
        e.preventDefault();
        setContextMenu({ kind: "desktop", x: e.clientX, y: e.clientY });
      }}
    >
      <div className="pointer-events-none absolute inset-0" />

      <div className="relative grid auto-rows-max grid-cols-[repeat(auto-fill,84px)] gap-3 p-4">
        {icons.map((icon) => {
          const Icon = iconFor(icon.id);
          const isSelected = selectedId === icon.id;
          return (
            <button
              key={icon.id}
              type="button"
              className={cn(
                "group pointer-events-auto rounded-xl p-2 text-center",
                "focus-visible:ring-2 focus-visible:ring-white/80",
                isSelected ? "bg-white/15" : "hover:bg-white/10"
              )}
              onClick={(e) => {
                e.stopPropagation();
                setSelected(icon.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openApp(icon.appId);
              }}
              aria-label={`${icon.label} desktop icon`}
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 shadow">
                <Icon className="h-6 w-6 text-white/90" />
              </div>
              <div className="mt-2 max-w-[72px] truncate text-[11px] leading-tight text-white/90">
                {icon.label}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
