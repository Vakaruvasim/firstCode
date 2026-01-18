import React from "react";

export default function TrashIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 5h6l1 2h4v2H4V7h4l1-2Z"
        fill="currentColor"
        fillOpacity="0.8"
      />
      <rect
        x="6"
        y="9"
        width="12"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M10 12v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14 12v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

