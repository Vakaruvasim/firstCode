"use client";

import React from "react";
import { cn } from "@lib/utils";

export default function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="absolute inset-0 z-[80] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} modal`}
      onPointerDown={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className={cn(
          "relative w-[min(560px,92vw)] rounded-2xl",
          "border border-white/15 bg-black/55 backdrop-blur-xl",
          "shadow-window animate-pop"
        )}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="text-sm font-semibold text-white/90">{title}</div>
          <button
            type="button"
            className="rounded-md px-2 py-1 text-xs text-white/80 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={onClose}
            aria-label="Close modal"
          >
            Close
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

