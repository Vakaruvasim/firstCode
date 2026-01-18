"use client";

import React from "react";
import { useSystemStore } from "@store/systemStore";
import Modal from "@components/system/Modal";
import AboutApp from "@components/apps/AboutApp";

export default function ModalHost() {
  const modal = useSystemStore((s) => s.modal);
  const closeModal = useSystemStore((s) => s.closeModal);
  const resetSystem = useSystemStore((s) => s.resetSystem);

  if (!modal) return null;

  if (modal.kind === "about") {
    return (
      <Modal title="About" onClose={closeModal}>
        <AboutApp />
      </Modal>
    );
  }

  return (
    <Modal title="Shutdown" onClose={closeModal}>
      <div className="space-y-3 text-sm">
        <p className="text-white/90">
          This is a demo. &quot;Shutdown&quot; will just reload the page.
        </p>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={closeModal}
          >
            Cancel
          </button>
          <button
            type="button"
            className="rounded-lg bg-white/20 px-3 py-2 text-xs hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={() => location.reload()}
            aria-label="Shutdown system"
          >
            Shutdown
          </button>
        </div>

        <div className="pt-2 text-[11px] text-white/60">
          Tip: Use Settings  Reset to clear saved state.
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
          onClick={resetSystem}
          aria-label="Reset system (clear localStorage and reload)"
        >
          Reset system
        </button>
      </div>
    </Modal>
  );
}
