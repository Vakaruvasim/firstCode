import React from "react";

export default function FileIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 3h7l3 3v15H7V3Z"
        fill="#e5e7eb"
      />
      <path d="M14 3v4h4" fill="#cbd5e1" />
      <path d="M9 11h8" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M9 14h8" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M9 17h6" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

