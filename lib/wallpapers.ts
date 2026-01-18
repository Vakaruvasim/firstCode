import type { WallpaperId } from "@lib/types";

export type Wallpaper = {
  id: WallpaperId;
  name: string;
  className: string;
};

export const WALLPAPERS: Wallpaper[] = [
  {
    id: "aurora",
    name: "Aurora",
    className:
      "bg-[radial-gradient(circle_at_20%_20%,rgba(120,255,214,0.38),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(120,162,255,0.35),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(255,120,204,0.25),transparent_45%),linear-gradient(135deg,#0b1020,#070914)]",
  },
  {
    id: "dunes",
    name: "Dunes",
    className:
      "bg-[radial-gradient(circle_at_20%_30%,rgba(255,210,120,0.28),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(120,210,255,0.22),transparent_48%),linear-gradient(135deg,#141016,#09070c)]",
  },
  {
    id: "noir",
    name: "Noir",
    className:
      "bg-[linear-gradient(135deg,#0a0a0c,#0f1016),radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.06),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(140,180,255,0.10),transparent_55%)]",
  },
];

export function wallpaperById(id: WallpaperId) {
  return WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
}

