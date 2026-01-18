import React from "react";

export default function SystemMark({
  className,
}: {
  className?: string;
}) {
  // Original geometric mark (not Apple).
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5c5.247 0 9.5 4.253 9.5 9.5S17.247 21.5 12 21.5 2.5 17.247 2.5 12 6.753 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M7.2 12.1c1.8-3 3.8-4.6 5.4-4.6 2.2 0 3.6 2.3 3.6 4.5 0 3.2-2.5 5.2-5.2 5.2-1.9 0-3.1-1-3.8-2.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

