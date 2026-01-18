import React from "react";

export default function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="7" fill="#d1d5db" />
      <circle cx="12" cy="12" r="3" fill="#111827" fillOpacity="0.6" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M19.8 4.2l-2.1 2.1M6.3 17.7l-2.1 2.1"
        stroke="#6b7280"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

