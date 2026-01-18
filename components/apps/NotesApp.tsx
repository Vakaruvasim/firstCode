"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import { cn } from "@lib/utils";
import type { Note } from "@lib/types";

export default function NotesApp({ windowId }: { windowId: string }) {
  const notes = useSystemStore((s) => s.notes);
  const selectedId = useSystemStore((s) => s.selectedNoteId);
  const select = useSystemStore((s) => s.notesSelect);
  const create = useSystemStore((s) => s.notesCreate);
  const update = useSystemStore((s) => s.notesUpdate);
  const del = useSystemStore((s) => s.notesDelete);
  const setWindowTitle = useSystemStore((s) => s.setWindowTitle);

  React.useEffect(() => {
    setWindowTitle(windowId, "Notes");
  }, [setWindowTitle, windowId]);

  React.useEffect(() => {
    if (!selectedId && notes[0]) select(notes[0].id);
  }, [notes, select, selectedId]);

  const selected = notes.find((n) => n.id === selectedId) ?? null;

  return (
    <div className="flex h-full">
      <aside className="w-60 border-r border-white/10 bg-white/5">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <div className="text-xs font-semibold text-white/85">Notes</div>
          <button
            type="button"
            className="rounded-lg bg-white/10 px-2 py-1 text-[11px] hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={create}
            aria-label="Create note"
          >
            +
          </button>
        </div>
        <div className="max-h-full overflow-auto p-2">
          {notes.map((n: Note) => (
            <button
              key={n.id}
              type="button"
              className={cn(
                "mb-2 w-full rounded-xl p-3 text-left",
                "hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70",
                n.id === selectedId ? "bg-white/10" : "bg-white/5"
              )}
              onClick={() => select(n.id)}
              aria-label={`Select note ${n.title}`}
            >
              <div className="truncate text-xs font-medium text-white/90">
                {n.title || "Untitled"}
              </div>
              <div className="mt-1 truncate text-[10px] text-white/55">
                {new Date(n.updatedAt).toLocaleString()}
              </div>
            </button>
          ))}
        </div>
      </aside>

      <main className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/10 px-3 py-2">
          <div className="text-xs text-white/70">Editor</div>
          {selected && (
            <button
              type="button"
              className="rounded-lg bg-white/10 px-3 py-2 text-[11px] hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
              onClick={() => del(selected.id)}
              aria-label="Delete note"
            >
              Delete
            </button>
          )}
        </div>

        {!selected ? (
          <div className="p-4 text-sm text-white/70">No note selected.</div>
        ) : (
          <div className="flex flex-1 flex-col gap-2 p-3">
            <input
              value={selected.title}
              onChange={(e) => update(selected.id, { title: e.target.value })}
              className="rounded-lg bg-white/5 px-3 py-2 text-sm text-white/90 placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-white/70"
              placeholder="Title"
              aria-label="Note title"
            />
            <textarea
              value={selected.body}
              onChange={(e) => update(selected.id, { body: e.target.value })}
              className="flex-1 resize-none rounded-lg bg-white/5 px-3 py-3 text-sm text-white/90 placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-white/70"
              placeholder="Write something..."
              aria-label="Note body"
            />
          </div>
        )}
      </main>
    </div>
  );
}

