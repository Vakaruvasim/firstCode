"use client";

import React from "react";

export default function SmallScreenHint() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-12 z-[60] mx-auto max-w-[min(720px,92vw)] rounded-xl bg-black/40 p-3 text-center text-xs text-white/90 shadow-window backdrop-blur-md md:hidden">
      This UI is best on desktop-sized screens.
    </div>
  );
}
