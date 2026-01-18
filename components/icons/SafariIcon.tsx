import React from "react";

export default function SafariIcon({ className }: { className?: string }) {
  // Original compass-like icon.
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="rg" cx="0.4" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#a3e6ff" />
          <stop offset="1" stopColor="#3b82f6" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9" fill="url(#rg)" />
      <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.35)" />
      <path
        d="M14.8 9.2 12.8 13.0 9.2 14.8 11.0 11.2 14.8 9.2Z"
        fill="rgba(15,23,42,0.65)"
      />
      <circle cx="12" cy="12" r="1.2" fill="rgba(255,255,255,0.85)" />
    </svg>
  );
}

