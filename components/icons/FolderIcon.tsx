import React from "react";

export default function FolderIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 7.5c0-1.1.9-2 2-2h4l2 2h8c1.1 0 2 .9 2 2v8.8c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V7.5Z"
        fill="#93c5fd"
      />
      <path
        d="M4.5 9.2h19"
        stroke="rgba(15,23,42,0.35)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

