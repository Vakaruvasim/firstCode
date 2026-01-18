export type TerminalLine = {
  id: string;
  kind: "out" | "err" | "sys";
  text: string;
};

export type TerminalState = {
  cwd: string;
};

export type TerminalResult = {
  nextState: TerminalState;
  lines: TerminalLine[];
  clear?: boolean;
};

function line(kind: TerminalLine["kind"], text: string): TerminalLine {
  return {
    id: `line_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`,
    kind,
    text,
  };
}

export function runCommand(inputRaw: string, state: TerminalState): TerminalResult {
  const input = inputRaw.trim();
  if (!input) {
    return { nextState: state, lines: [] };
  }

  const [cmd, ...rest] = input.split(/\s+/);
  const args = rest.join(" ");

  switch (cmd) {
    case "help":
      return {
        nextState: state,
        lines: [
          line("sys", "Available commands:"),
          line("sys", "  help, ls, pwd, echo <text>, date, clear"),
        ],
      };
    case "ls":
      return {
        nextState: state,
        lines: [line("out", "Desktop  Documents  Downloads  notes.txt")],
      };
    case "pwd":
      return {
        nextState: state,
        lines: [line("out", state.cwd)],
      };
    case "echo":
      return {
        nextState: state,
        lines: [line("out", args)],
      };
    case "date":
      return {
        nextState: state,
        lines: [line("out", new Date().toString())],
      };
    case "clear":
      return {
        nextState: state,
        lines: [],
        clear: true,
      };
    default:
      return {
        nextState: state,
        lines: [line("err", `Command not found: ${cmd}`)],
      };
  }
}

