import React from "react";

export default function NotesIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="3" fill="#fde68a" />
      <rect x="4" y="3" width="16" height="4" rx="3" fill="#f59e0b" />
      <path d="M7 10h10" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7 13h10" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7 16h7" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

