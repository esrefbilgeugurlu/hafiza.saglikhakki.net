import React from "react";

/**
 * Universal bilingual architectural emblem for Tıbbın Hafızası / Memory of Medicine:
 * Combines the open archival ledger (Memory), Rod of Asclepius (Medicine), and
 * Shadow Archive corner brackets + burgundy seal bar on SH Navy (#13294B).
 */
export function BrandMark({
  className = "h-12 w-12",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#13294B" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="12.25"
        stroke="#F5F2EB"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <rect x="17" y="7.5" width="30" height="3" rx="1.5" fill="#8C2D2D" />
      <path
        d="M12.5 21V15.5C12.5 14.395 13.395 13.5 14.5 13.5H20"
        stroke="#EAE6DD"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 13.5H49.5C50.605 13.5 51.5 14.395 51.5 15.5V21"
        stroke="#EAE6DD"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 43V48.5C12.5 49.605 13.395 50.5 14.5 50.5H20"
        stroke="#EAE6DD"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 50.5H49.5C50.605 50.5 51.5 49.605 51.5 48.5V43"
        stroke="#EAE6DD"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 47.5C21.5 45.2 27.2 46 32 49.2C36.8 46 42.5 45.2 48 47.5"
        stroke="#F5F2EB"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 42.3C23.8 40.9 28 41.6 32 44C36 41.6 40.2 40.9 44.5 42.3"
        stroke="#EAE6DD"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <line
        x1="32"
        y1="16.5"
        x2="32"
        y2="48.5"
        stroke="#F5F2EB"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="15.5" r="2.6" fill="#F5F2EB" />
      <path
        d="M27.8 20.5C24.2 22 24.4 26.2 32 27.8C39.2 29.3 39.2 33.8 32 35.4C25.5 36.8 26.4 40.5 31.6 41.4"
        stroke="#EAE6DD"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="20.3" r="1.7" fill="#D96B6B" />
    </svg>
  );
}
