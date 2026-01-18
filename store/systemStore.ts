"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type {
  AppId,
  DesktopIcon,
  DockApp,
  FinderItem,
  Note,
  Rect,
  WallpaperId,
  WindowModel,
} from "@lib/types";
import { DEFAULT_FINDER_ITEMS } from "@lib/mockFs";
import { id } from "@lib/utils";

type ContextMenuState =
  | null
  | {
      kind: "desktop" | "dock";
      x: number;
      y: number;
      dockAppId?: AppId;
    };

type ModalState = null | { kind: "about" | "shutdown" };

export type SystemState = {
  wallpaperId: WallpaperId;
  dockMagnification: boolean;
  activeAppId: AppId | null;

  desktopIcons: DesktopIcon[];
  selectedDesktopIconId: string | null;

  windows: WindowModel[];

  finderItems: FinderItem[];
  finderLocation: FinderItem["parent"];

  notes: Note[];
  selectedNoteId: string | null;

  contextMenu: ContextMenuState;
  modal: ModalState;

  setWallpaper: (id: WallpaperId) => void;
  toggleDockMagnification: () => void;

  openApp: (appId: AppId, options?: { forceNewWindow?: boolean }) => void;
  closeApp: (appId: AppId) => void;

  focusWindow: (windowId: string) => void;
  closeWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  toggleMaximizeWindow: (windowId: string, viewport: { w: number; h: number }) => void;
  setWindowRect: (windowId: string, rect: Rect) => void;
  setWindowTitle: (windowId: string, title: string) => void;

  setSelectedDesktopIcon: (id: string | null) => void;

  setContextMenu: (menu: ContextMenuState) => void;
  closeContextMenu: () => void;

  openModal: (kind: NonNullable<ModalState>["kind"]) => void;
  closeModal: () => void;

  dockApps: DockApp[];

  finderSetLocation: (loc: FinderItem["parent"]) => void;
  finderCreateFolder: (name?: string, parentOverride?: FinderItem["parent"]) => void;

  notesCreate: () => void;
  notesSelect: (id: string) => void;
  notesUpdate: (id: string, patch: Partial<Pick<Note, "title" | "body">>) => void;
  notesDelete: (id: string) => void;

  resetSystem: () => void;
};

const DEFAULT_WINDOWS: WindowModel[] = [];

function defaultIcons(): DesktopIcon[] {
  return [
    { id: "files", label: "Files", appId: "finder" },
    { id: "notes", label: "Notes", appId: "notes" },
    { id: "trash", label: "Trash", appId: "finder" },
  ];
}

function defaultDockApps(): DockApp[] {
  return [
    { appId: "finder", label: "Finder" },
    { appId: "safari", label: "Safari" },
    { appId: "notes", label: "Notes" },
    { appId: "terminal", label: "Terminal" },
    { appId: "settings", label: "Settings" },
  ];
}

function defaultNote(): Note {
  const ts = Date.now();
  return {
    id: id("note"),
    title: "Welcome",
    body:
      "This is a tiny Notes app.\n\n- Notes persist to localStorage\n- Keyboard focus rings are enabled\n- Try dragging windows around",
    updatedAt: ts,
  };
}

function createWindow(appId: AppId, z: number): WindowModel {
  const base: Rect = { x: 120 + z * 12, y: 90 + z * 10, w: 760, h: 520 };
  const titleByApp: Record<AppId, string> = {
    finder: "Finder",
    safari: "Safari",
    notes: "Notes",
    terminal: "Terminal",
    settings: "Settings",
    about: "About",
  };
  return {
    id: id("win"),
    appId,
    title: titleByApp[appId],
    rect: base,
    z,
    isFocused: true,
    isMinimized: false,
    isMaximized: false,
  };
}

export const useSystemStore = create<SystemState>()(
  persist(
    (set, get) => ({
      wallpaperId: "aurora",
      dockMagnification: true,
      activeAppId: null,

      desktopIcons: defaultIcons(),
      selectedDesktopIconId: null,

      windows: DEFAULT_WINDOWS,

      finderItems: DEFAULT_FINDER_ITEMS,
      finderLocation: "Desktop",

      notes: [defaultNote()],
      selectedNoteId: null,

      contextMenu: null,
      modal: null,

      setWallpaper: (wallpaperId) => set({ wallpaperId }),
      toggleDockMagnification: () =>
        set((s) => ({ dockMagnification: !s.dockMagnification })),

      openApp: (appId, options) => {
        const { windows } = get();
        const existing = windows.find((w) => w.appId === appId);
        if (existing && !options?.forceNewWindow) {
          set((s) => ({
            activeAppId: appId,
            windows: s.windows.map((w) =>
              w.id === existing.id
                ? {
                    ...w,
                    isMinimized: false,
                    isFocused: true,
                    z: Math.max(...s.windows.map((x) => x.z), 0) + 1,
                  }
                : { ...w, isFocused: false }
            ),
          }));
          return;
        }

        set((s) => {
          const topZ = Math.max(...s.windows.map((w) => w.z), 0);
          const win = createWindow(appId, topZ + 1);
          return {
            activeAppId: appId,
            windows: [...s.windows.map((w) => ({ ...w, isFocused: false })), win],
          };
        });
      },

      closeApp: (appId) => {
        set((s) => {
          const remaining = s.windows.filter((w) => w.appId !== appId);
          const nextActive = remaining
            .slice()
            .sort((a, b) => b.z - a.z)[0]?.appId ?? null;
          return {
            windows: remaining,
            activeAppId: nextActive,
          };
        });
      },

      focusWindow: (windowId) => {
        set((s) => {
          const topZ = Math.max(...s.windows.map((w) => w.z), 0) + 1;
          const focused = s.windows.find((w) => w.id === windowId);
          return {
            activeAppId: focused?.appId ?? s.activeAppId,
            windows: s.windows.map((w) =>
              w.id === windowId
                ? { ...w, isFocused: true, isMinimized: false, z: topZ }
                : { ...w, isFocused: false }
            ),
          };
        });
      },

      closeWindow: (windowId) => {
        set((s) => {
          const remaining = s.windows.filter((w) => w.id !== windowId);
          const nextTop = remaining.slice().sort((a, b) => b.z - a.z)[0];
          return {
            windows: remaining.map((w) => ({ ...w, isFocused: w.id === nextTop?.id })),
            activeAppId: nextTop?.appId ?? null,
          };
        });
      },

      minimizeWindow: (windowId) => {
        set((s) => ({
          windows: s.windows.map((w) =>
            w.id === windowId
              ? { ...w, isMinimized: true, isFocused: false }
              : w
          ),
          activeAppId:
            s.windows
              .filter((w) => w.id !== windowId && !w.isMinimized)
              .slice()
              .sort((a, b) => b.z - a.z)[0]?.appId ?? null,
        }));
      },

      toggleMaximizeWindow: (windowId, viewport) => {
        set((s) => ({
          windows: s.windows.map((w) => {
            if (w.id !== windowId) return w;

            if (!w.isMaximized) {
              // leave room for menu bar + dock padding
              const nextRect: Rect = {
                x: 12,
                y: 36,
                w: Math.max(360, viewport.w - 24),
                h: Math.max(240, viewport.h - 36 - 96),
              };
              return {
                ...w,
                isMaximized: true,
                restoreRect: w.rect,
                rect: nextRect,
              };
            }

            return {
              ...w,
              isMaximized: false,
              rect: w.restoreRect ?? w.rect,
              restoreRect: undefined,
            };
          }),
        }));
      },

      setWindowRect: (windowId, rect) =>
        set((s) => ({
          windows: s.windows.map((w) => (w.id === windowId ? { ...w, rect } : w)),
        })),

      setWindowTitle: (windowId, title) =>
        set((s) => ({
          windows: s.windows.map((w) => (w.id === windowId ? { ...w, title } : w)),
        })),

      setSelectedDesktopIcon: (selectedDesktopIconId) => set({ selectedDesktopIconId }),

      setContextMenu: (contextMenu) => set({ contextMenu }),
      closeContextMenu: () => set({ contextMenu: null }),

      openModal: (kind) => set({ modal: { kind } }),
      closeModal: () => set({ modal: null }),

      dockApps: defaultDockApps(),

      finderSetLocation: (finderLocation) => set({ finderLocation }),
      finderCreateFolder: (name, parentOverride) => {
        const n = (name ?? "New Folder").trim() || "New Folder";
        set((s) => ({
          finderItems: [
            {
              id: id("folder"),
              name: n,
              type: "folder",
              parent: parentOverride ?? s.finderLocation,
            },
            ...s.finderItems,
          ],
        }));
      },

      notesCreate: () => {
        const note: Note = {
          id: id("note"),
          title: "Untitled",
          body: "",
          updatedAt: Date.now(),
        };
        set((s) => ({
          notes: [note, ...s.notes],
          selectedNoteId: note.id,
        }));
      },
      notesSelect: (selectedNoteId) => set({ selectedNoteId }),
      notesUpdate: (id, patch) => {
        set((s) => ({
          notes: s.notes.map((n) =>
            n.id === id
              ? {
                  ...n,
                  ...patch,
                  updatedAt: Date.now(),
                  title:
                    (patch.title ?? n.title).trim() ||
                    (patch.body ?? n.body).trim().split("\n")[0]?.slice(0, 48) ||
                    "Untitled",
                }
              : n
          ),
        }));
      },
      notesDelete: (noteId) => {
        set((s) => {
          const remaining = s.notes.filter((n) => n.id !== noteId);
          const nextSelected =
            s.selectedNoteId === noteId ? remaining[0]?.id ?? null : s.selectedNoteId;
          return { notes: remaining, selectedNoteId: nextSelected };
        });
      },

      resetSystem: () => {
        // Clear localStorage key used by persist. We keep it explicit to avoid wiping other apps.
        try {
          localStorage.removeItem("macos-emulator-v1");
        } catch {
          // ignore
        }
        location.reload();
      },
    }),
    {
      name: "macos-emulator-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        wallpaperId: s.wallpaperId,
        dockMagnification: s.dockMagnification,
        activeAppId: s.activeAppId,
        windows: s.windows,
        finderItems: s.finderItems,
        finderLocation: s.finderLocation,
        notes: s.notes,
        selectedNoteId: s.selectedNoteId,
      }),
    }
  )
);
