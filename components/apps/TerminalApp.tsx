"use client";

import React from "react";
import { runCommand, type TerminalLine, type TerminalState } from "@lib/terminal";
import { useSystemStore } from "@store/systemStore";

export default function TerminalApp({ windowId }: { windowId: string }) {
  const setWindowTitle = useSystemStore((s) => s.setWindowTitle);
  React.useEffect(() => {
    setWindowTitle(windowId, "Terminal");
  }, [setWindowTitle, windowId]);

  const [state, setState] = React.useState<TerminalState>({ cwd: "/" });
  const [lines, setLines] = React.useState<TerminalLine[]>([
    { id: "boot", kind: "sys", text: "Type 'help' for commands." },
  ]);
  const [input, setInput] = React.useState("");
  const endRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines.length]);

  const submit = () => {
    const cmd = input;
    setInput("");
    setLines((l) => [
      ...l,
      { id: `in_${Date.now()}`, kind: "out", text: `$ ${cmd}` },
    ]);

    const res = runCommand(cmd, state);
    setState(res.nextState);
    if (res.clear) {
      setLines([{ id: "boot2", kind: "sys", text: "(cleared)" }, ...res.lines]);
    } else {
      setLines((l) => [...l, ...res.lines]);
    }
  };

  return (
    <div className="flex h-full flex-col bg-black/30">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-3 py-2">
        <div className="text-xs text-white/70">shell</div>
        <div className="text-[10px] text-white/50">pwd: {state.cwd}</div>
      </div>
      <div className="flex-1 overflow-auto p-3 font-mono text-xs">
        {lines.map((l) => (
          <div
            key={l.id}
            className={
              l.kind === "err"
                ? "text-red-300"
                : l.kind === "sys"
                ? "text-white/70"
                : "text-white/90"
            }
          >
            {l.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="border-t border-white/10 bg-white/5 p-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label className="flex items-center gap-2">
          <span className="text-xs text-white/70">$</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-lg bg-black/40 px-3 py-2 font-mono text-xs text-white/90 focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Terminal input"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
      </form>
    </div>
  );
}

