import React from "react";

export default function FinderIcon({ className }: { className?: string }) {
  // Original two-tone face icon (not Apple).
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#79b7ff" />
          <stop offset="1" stopColor="#b7e0ff" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#g)" />
      <path d="M12 3v18" stroke="#0b1020" strokeOpacity="0.35" />
      <circle cx="8.7" cy="10" r="1" fill="#0b1020" fillOpacity="0.65" />
      <circle cx="15.2" cy="10" r="1" fill="#0b1020" fillOpacity="0.65" />
      <path
        d="M8 15c1.6 1.3 6.4 1.3 8 0"
        stroke="#0b1020"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

