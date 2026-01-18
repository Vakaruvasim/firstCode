"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import FolderIcon from "@components/icons/FolderIcon";
import FileIcon from "@components/icons/FileIcon";
import { cn } from "@lib/utils";
import type { FinderItem } from "@lib/types";

export default function FinderApp({ windowId }: { windowId: string }) {
  const location = useSystemStore((s) => s.finderLocation);
  const items = useSystemStore((s) => s.finderItems);
  const setLocation = useSystemStore((s) => s.finderSetLocation);
  const createFolder = useSystemStore((s) => s.finderCreateFolder);
  const setWindowTitle = useSystemStore((s) => s.setWindowTitle);

  React.useEffect(() => {
    setWindowTitle(windowId, `Finder • ${location}`);
  }, [location, setWindowTitle, windowId]);

  const visible = items.filter((i) => i.parent === location);

  return (
    <div className="flex h-full w-full">
      <aside className="w-52 border-r border-white/10 bg-white/5 p-3">
        <div className="text-[10px] uppercase tracking-wide text-white/60">Favorites</div>
        <div className="mt-2 space-y-1">
          {(["Desktop", "Documents", "Downloads"] as const).map((loc) => (
            <button
              key={loc}
              type="button"
              className={cn(
                "w-full rounded-lg px-2 py-2 text-left text-xs",
                "hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70",
                loc === location && "bg-white/10"
              )}
              onClick={() => setLocation(loc)}
              aria-label={`Open ${loc}`}
            >
              {loc}
            </button>
          ))}
        </div>

        <div className="mt-4 border-t border-white/10 pt-3">
          <button
            type="button"
            className="w-full rounded-lg bg-white/10 px-2 py-2 text-left text-xs hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={() => createFolder()}
            aria-label="Create folder"
          >
            + New Folder
          </button>
        </div>
      </aside>

      <main className="flex-1">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/10 px-4 py-2">
          <div className="text-xs text-white/80">{location}</div>
          <div className="text-[10px] text-white/55">{visible.length} items</div>
        </div>

        <div className="grid auto-rows-max grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3 p-4">
          {visible.map((it: FinderItem) => {
            const Icon = it.type === "folder" ? FolderIcon : FileIcon;
            return (
              <div
                key={it.id}
                className="rounded-xl bg-white/5 p-3 hover:bg-white/10"
                role="group"
                aria-label={`${it.type} ${it.name}`}
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                    <Icon className="h-5 w-5 text-white/85" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-white/90">{it.name}</div>
                    <div className="text-[10px] text-white/55">{it.type}</div>
                  </div>
                </div>
              </div>
            );
          })}

          {visible.length === 0 && (
            <div className="col-span-full rounded-xl bg-white/5 p-4 text-xs text-white/70">
              This folder is empty. Use &quot;New Folder&quot; (sidebar) or right-click the desktop.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
