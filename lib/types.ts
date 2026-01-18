export type AppId = "finder" | "safari" | "notes" | "terminal" | "settings" | "about";

export type WallpaperId = "aurora" | "dunes" | "noir";

export type Rect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type DesktopIconId = "trash" | "notes" | "files";

export type DesktopIcon = {
  id: DesktopIconId;
  label: string;
  appId: AppId;
};

export type WindowModel = {
  id: string;
  appId: AppId;
  title: string;
  rect: Rect;
  z: number;
  isFocused: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  restoreRect?: Rect;
};

export type DockApp = {
  appId: AppId;
  label: string;
};

export type FinderItem = {
  id: string;
  name: string;
  type: "folder" | "file";
  parent: "Desktop" | "Documents" | "Downloads";
};

export type Note = {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
};

