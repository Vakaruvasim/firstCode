"use client";

import React from "react";
import { safeUrl } from "@lib/utils";
import { useSystemStore } from "@store/systemStore";

export default function SafariApp({ windowId }: { windowId: string }) {
  const setWindowTitle = useSystemStore((s) => s.setWindowTitle);
  const [input, setInput] = React.useState("https://example.com");
  const [url, setUrl] = React.useState<string | null>("https://example.com");

  React.useEffect(() => {
    setWindowTitle(windowId, "Safari");
  }, [setWindowTitle, windowId]);

  const canLoad = url && safeUrl(url);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-3 py-2">
        <div className="text-[10px] uppercase tracking-wide text-white/55">Address</div>
        <form
          className="flex flex-1 items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setUrl(input.trim());
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-lg bg-black/40 px-3 py-2 text-xs text-white/90 placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-white/70"
            placeholder="https://..."
            aria-label="Address bar"
          />
          <button
            type="submit"
            className="rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Go"
          >
            Go
          </button>
        </form>
      </div>

      <div className="flex-1 bg-black/10">
        {!url && (
          <StartPage onPick={(u) => {
            setInput(u);
            setUrl(u);
          }} />
        )}

        {url && !canLoad && (
          <div className="p-4 text-sm text-white/80">
            <div className="text-base font-semibold">Blocked for demo</div>
            <p className="mt-1 text-sm text-white/70">
              Only <span className="font-mono">https://</span> URLs are allowed in this demo.
            </p>
            <div className="mt-3">
              <button
                type="button"
                className="rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70"
                onClick={() => setUrl(null)}
              >
                Open Start Page
              </button>
            </div>
          </div>
        )}

        {canLoad && (
          <iframe
            key={canLoad}
            src={canLoad}
            title="Safari iframe"
            className="h-full w-full"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
          />
        )}
      </div>
    </div>
  );
}

function StartPage({ onPick }: { onPick: (u: string) => void }) {
  const picks = [
    { label: "Example", url: "https://example.com" },
    { label: "MDN", url: "https://developer.mozilla.org" },
    { label: "W3C", url: "https://www.w3.org" },
  ];

  return (
    <div className="p-5">
      <div className="text-lg font-semibold text-white/90">Start Page</div>
      <div className="mt-1 text-sm text-white/70">
        Pick a safe demo URL to load in an iframe.
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {picks.map((p) => (
          <button
            key={p.url}
            type="button"
            className="rounded-xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={() => onPick(p.url)}
            aria-label={`Open ${p.label}`}
          >
            <div className="text-sm font-medium">{p.label}</div>
            <div className="mt-1 text-xs text-white/60">{p.url}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

