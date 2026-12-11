import React from "react";

export function ObjectIllustration({ id }: { id: string }) {
  const stroke = "currentColor";

  switch (id) {
    case "spekulum":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <path
            d="M18 32 C42 32, 62 38, 92 26"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18 46 C42 46, 62 48, 92 60"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M28 46 L22 76 M36 46 L34 74"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="32" cy="39" r="3" stroke={stroke} strokeWidth="1.5" />
          <path d="M40 33 L40 53" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      );

    case "hucre-kabi":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="48" rx="38" ry="18" stroke={stroke} strokeWidth="1.7" />
          <ellipse cx="60" cy="42" rx="38" ry="18" stroke={stroke} strokeWidth="1.5" />
          <circle cx="48" cy="44" r="4" stroke="#8C2D2D" strokeWidth="1.5" />
          <circle cx="64" cy="40" r="5" stroke="#8C2D2D" strokeWidth="1.5" />
          <circle cx="72" cy="48" r="3" stroke="#8C2D2D" strokeWidth="1.5" />
          <circle cx="56" cy="51" r="2.5" stroke="#8C2D2D" strokeWidth="1.4" />
        </svg>
      );

    case "dogum-kontrol-hapi":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="22" y="18" width="76" height="54" rx="6" stroke={stroke} strokeWidth="1.7" />
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => (
              <circle
                key={`${col}-${row}`}
                cx={34 + col * 13}
                cy={31 + row * 14}
                r="4"
                stroke={row === 2 ? "#2B4C6F" : stroke}
                strokeWidth="1.4"
              />
            ))
          )}
        </svg>
      );

    case "antibiyotik-sisesi":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="46" y="14" width="28" height="10" rx="2" stroke={stroke} strokeWidth="1.7" />
          <path
            d="M49 24 L49 31 L38 40 L38 74 C38 76 40 78 42 78 L78 78 C80 78 82 76 82 74 L82 40 L71 31 L71 24"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <rect x="44" y="45" width="32" height="22" stroke="#8C2D2D" strokeWidth="1.3" />
          <path d="M51 53 L69 53 M51 59 L64 59" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );

    case "nabiz-oksimetresi":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <path
            d="M26 36 C26 27 33 22 42 22 L86 22 C92 22 96 26 96 32 L96 42 L26 42 Z"
            stroke={stroke}
            strokeWidth="1.7"
          />
          <path
            d="M26 48 L96 48 L96 58 C96 64 92 68 86 68 L42 68 C33 68 26 63 26 54 Z"
            stroke={stroke}
            strokeWidth="1.7"
          />
          <rect x="48" y="27" width="32" height="11" rx="2" stroke="#2B4C6F" strokeWidth="1.4" />
          <path d="M54 33 L62 33 L64 29 L67 36 L69 33 L74 33" stroke="#2B4C6F" strokeWidth="1.3" />
        </svg>
      );

    case "onam-formu":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="30" y="12" width="60" height="66" rx="2" stroke={stroke} strokeWidth="1.7" />
          <path d="M40 26 L80 26 M40 36 L76 36 M40 46 L72 46" stroke={stroke} strokeWidth="1.4" />
          <path
            d="M42 64 C48 56, 54 68, 60 61 C64 57, 70 65, 78 60"
            stroke="#3A5A40"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M40 69 L80 69" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
      );

    case "yetim-ilac-flakonu":
    default:
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="45" y="14" width="30" height="8" rx="1.5" stroke={stroke} strokeWidth="1.7" />
          <path d="M48 22 L48 28 L42 35 L42 74 C42 76 44 78 46 78 L74 78 C76 78 78 76 78 74 L78 35 L72 28 L72 22" stroke={stroke} strokeWidth="1.7" />
          <path d="M42 56 L78 56" stroke="#2B4C6F" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="60" cy="44" r="6" stroke="#13294B" strokeWidth="1.5" />
          <path d="M60 40 L60 48 M56 44 L64 44" stroke="#13294B" strokeWidth="1.5" />
        </svg>
      );
  }
}
