import type { FinderItem } from "@lib/types";

export const DEFAULT_FINDER_ITEMS: FinderItem[] = [
  { id: "f_1", name: "Projects", type: "folder", parent: "Documents" },
  { id: "f_2", name: "Screenshots", type: "folder", parent: "Desktop" },
  { id: "f_3", name: "Readme.txt", type: "file", parent: "Desktop" },
  { id: "f_4", name: "Resume.pdf", type: "file", parent: "Documents" },
  { id: "f_5", name: "Demo.zip", type: "file", parent: "Downloads" },
];

