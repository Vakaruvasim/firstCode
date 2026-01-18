"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import WindowFrame from "@components/system/WindowFrame";
import FinderApp from "@components/apps/FinderApp";
import SafariApp from "@components/apps/SafariApp";
import NotesApp from "@components/apps/NotesApp";
import TerminalApp from "@components/apps/TerminalApp";
import SettingsApp from "@components/apps/SettingsApp";
import AboutApp from "@components/apps/AboutApp";
import type { AppId, WindowModel } from "@lib/types";

function AppFor({ appId, windowId }: { appId: AppId; windowId: string }) {
  switch (appId) {
    case "finder":
      return <FinderApp windowId={windowId} />;
    case "safari":
      return <SafariApp windowId={windowId} />;
    case "notes":
      return <NotesApp windowId={windowId} />;
    case "terminal":
      return <TerminalApp windowId={windowId} />;
    case "settings":
      return <SettingsApp windowId={windowId} />;
    case "about":
      return <AboutApp />;
    default:
      return null;
  }
}

export default function WindowManager() {
  const windows = useSystemStore((s) => s.windows);

  const ordered = React.useMemo(
    () => windows.slice().sort((a, b) => a.z - b.z),
    [windows]
  );

  return (
    <div className="absolute inset-0 pt-8" aria-label="Window manager">
      {ordered.map((w: WindowModel) => {
        if (w.isMinimized) return null;
        return (
          <WindowFrame key={w.id} win={w}>
            <AppFor appId={w.appId} windowId={w.id} />
          </WindowFrame>
        );
      })}
    </div>
  );
}

