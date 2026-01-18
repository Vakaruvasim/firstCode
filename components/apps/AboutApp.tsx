"use client";

import React from "react";
import SystemMark from "@components/icons/SystemMark";

export default function AboutApp() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
          <SystemMark className="h-6 w-6 text-white/90" />
        </div>
        <div>
          <div className="text-sm font-semibold">macOS-like Emulator UI</div>
          <div className="text-xs text-white/70">
            Original, client-side desktop simulation (no Apple assets).
          </div>
        </div>
      </div>

      <div className="text-xs leading-relaxed text-white/85">
        <p>
          Built with Next.js App Router + TypeScript + Tailwind.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Window management: focus, z-index, minimize, maximize, close</li>
          <li>Dock + magnification</li>
          <li>Finder, Safari, Notes, Terminal, Settings</li>
          <li>State persistence via localStorage</li>
        </ul>
      </div>
    </div>
  );
}

