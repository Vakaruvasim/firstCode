"use client";

import React from "react";
import { nowIsoLocal } from "@lib/utils";
import { useSystemStore } from "@store/systemStore";
import SystemMark from "@components/icons/SystemMark";
import WifiIcon from "@components/icons/WifiIcon";
import BatteryIcon from "@components/icons/BatteryIcon";
import { cn } from "@lib/utils";

export default function MenuBar() {
  const activeAppId = useSystemStore((s) => s.activeAppId);
  const openModal = useSystemStore((s) => s.openModal);
  const openApp = useSystemStore((s) => s.openApp);
  const [clock, setClock] = React.useState(nowIsoLocal());

  React.useEffect(() => {
    const t = window.setInterval(() => setClock(nowIsoLocal()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const appName =
    activeAppId?.slice(0, 1).toUpperCase() + (activeAppId?.slice(1) ?? "");

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-50 h-8",
        "flex items-center justify-between",
        "bg-black/35 backdrop-blur-md",
        "px-3 text-xs"
      )}
      aria-label="Menu bar"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md px-2 py-1 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          onClick={() => openModal("about")}
          aria-label="Open About"
        >
          <SystemMark className="h-4 w-4" />
          <span className="font-medium">System</span>
        </button>

        <div className="mx-1 h-4 w-px bg-white/15" />

        <span className="font-semibold" aria-label="Active application">
          {activeAppId ? appName : "Desktop"}
        </span>
      </div>

      <nav className="flex items-center gap-2" aria-label="Menu items">
        <button
          type="button"
          className="rounded-md px-2 py-1 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
          onClick={() => openModal("about")}
        >
          About
        </button>
        <button
          type="button"
          className="rounded-md px-2 py-1 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
          onClick={() => openApp("settings")}
        >
          Settings
        </button>
        <button
          type="button"
          className="rounded-md px-2 py-1 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
          onClick={() => openModal("shutdown")}
        >
          Shutdown
        </button>
      </nav>

      <div className="flex items-center gap-3 text-white/90">
        <div className="flex items-center gap-1" aria-label="Wi-Fi status">
          <WifiIcon className="h-4 w-4" />
          <span className="sr-only">Wi-Fi: connected</span>
        </div>
        <div className="flex items-center gap-1" aria-label="Battery status">
          <BatteryIcon className="h-4 w-4" />
          <span className="sr-only">Battery: 84%</span>
        </div>
        <time aria-label="Local time" className="tabular-nums">
          {clock}
        </time>
      </div>
    </header>
  );
}

