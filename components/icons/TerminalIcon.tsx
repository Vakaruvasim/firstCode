import React from "react";

export default function TerminalIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" fill="#111827" />
      <path
        d="M7 10l3 2.2L7 14.5"
        stroke="#a7f3d0"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.5 14.6H17" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

