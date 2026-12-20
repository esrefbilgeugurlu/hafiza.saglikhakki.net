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

    case "rahim-ici-arac-dalkon":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <path
            d="M60 16 C44 16, 36 28, 36 41 C36 53, 46 60, 60 60 C74 60, 84 53, 84 41 C84 28, 76 16, 60 16 Z"
            stroke={stroke}
            strokeWidth="1.7"
          />
          <path d="M45 30 L34 26 M43 41 L32 41 M45 50 L36 54" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M75 30 L86 26 M77 41 L88 41 M75 50 L84 54" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="60" cy="39" r="9" stroke="#2B4C6F" strokeWidth="1.4" strokeDasharray="2 2" />
          <path d="M60 60 C60 68, 57 73, 58 80 M62 60 C62 68, 65 73, 64 80" stroke="#8C2D2D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "toz-maskesi-silikozis":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <path
            d="M32 42 C32 25, 88 25, 88 42 C88 60, 74 72, 60 72 C46 72, 32 60, 32 42 Z"
            stroke={stroke}
            strokeWidth="1.7"
          />
          <circle cx="60" cy="48" r="10" stroke="#2B4C6F" strokeWidth="1.5" />
          <path d="M55 48 L65 48 M60 43 L60 53" stroke="#2B4C6F" strokeWidth="1.4" />
          <path d="M32 36 C20 34, 18 46, 32 48 M88 36 C100 34, 102 46, 88 48" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="1.5" fill="#8C2D2D" />
          <circle cx="96" cy="22" r="1.5" fill="#8C2D2D" />
          <circle cx="20" cy="60" r="1.5" fill="#8C2D2D" />
          <circle cx="98" cy="58" r="1.5" fill="#8C2D2D" />
        </svg>
      );

    case "sari-humma-onam-sozlesmesi-1900":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="26" y="12" width="68" height="66" rx="2" stroke={stroke} strokeWidth="1.7" />
          <path d="M36 24 L84 24 M36 33 L78 33 M36 42 L80 42 M36 51 L68 51" stroke={stroke} strokeWidth="1.3" />
          <circle cx="74" cy="61" r="9" stroke="#8C2D2D" strokeWidth="1.6" />
          <path d="M70 61 L78 61 M74 57 L74 65" stroke="#8C2D2D" strokeWidth="1.3" />
          <path d="M36 64 C42 58, 48 67, 56 61" stroke="#2B4C6F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "faktor-viii-plazma-sisesi-1970":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="44" y="14" width="32" height="9" rx="1.5" stroke={stroke} strokeWidth="1.7" />
          <path d="M47 23 L47 29 L40 36 L40 73 C40 76 42 78 45 78 L75 78 C78 78 80 76 80 73 L80 36 L73 29 L73 23" stroke={stroke} strokeWidth="1.7" />
          <path d="M40 53 L80 53" stroke="#8C2D2D" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M60 36 C56 42, 55 46, 60 49 C65 46, 64 42, 60 36 Z" stroke="#8C2D2D" strokeWidth="1.5" />
          <path d="M49 62 L71 62 M49 68 L65 68" stroke="#2B4C6F" strokeWidth="1.3" />
        </svg>
      );

    case "talidomid-tableti-1957":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <circle cx="46" cy="46" r="19" stroke={stroke} strokeWidth="1.7" />
          <path d="M31 46 L61 46" stroke="#8C2D2D" strokeWidth="1.5" />
          <circle cx="78" cy="36" r="11" stroke="#2B4C6F" strokeWidth="1.5" strokeDasharray="2.5 2" />
          <path d="M71 36 L85 36" stroke="#2B4C6F" strokeWidth="1.3" />
          <rect x="24" y="16" width="72" height="58" rx="4" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.35" />
        </svg>
      );

    case "bcg-asisi-lubeck-1930":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="44" y="15" width="32" height="8" rx="1.5" stroke={stroke} strokeWidth="1.7" />
          <path
            d="M48 23 L48 31 L39 38 L39 72 C39 75 41 77 44 77 L76 77 C79 77 81 75 81 72 L81 38 L72 31 L72 23"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <rect x="45" y="45" width="30" height="20" stroke="#2B4C6F" strokeWidth="1.3" />
          <path d="M51 52 L69 52 M51 58 L64 58" stroke="#8C2D2D" strokeWidth="1.3" />
          <circle cx="60" cy="37" r="3" stroke="#8C2D2D" strokeWidth="1.3" />
        </svg>
      );

    case "kinin-tableti-1926":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="18" stroke={stroke} strokeWidth="1.7" />
          <path d="M35 48 L61 48 M48 35 L48 61" stroke="#3A5A40" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M74 64 L96 64 M76 56 L94 56" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M78 32 C82 26, 90 26, 94 32 C90 38, 82 38, 78 32 Z" stroke="#2B4C6F" strokeWidth="1.5" />
          <path d="M86 38 L86 50" stroke="#2B4C6F" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
      );

    case "cam-siringa-1955":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <rect x="32" y="40" width="48" height="14" rx="2" stroke={stroke} strokeWidth="1.7" />
          <path d="M80 47 L99 47" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 47 L32 47 M18 39 L18 55" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M42 40 L42 45 M52 40 L52 45 M62 40 L62 45 M72 40 L72 45" stroke="#2B4C6F" strokeWidth="1.2" />
          <path d="M36 50 L66 50" stroke="#8C2D2D" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M48 28 C52 18, 68 18, 72 28" stroke="#8C2D2D" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M72 28 L67 25 M72 28 L74 23" stroke="#8C2D2D" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M48 66 C52 76, 68 76, 72 66" stroke="#8C2D2D" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M48 66 L53 69 M48 66 L46 71" stroke="#8C2D2D" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "nakil-bekleme-listesi-2008":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <path d="M26 20 L94 20 L94 36 C89 36, 89 46, 94 46 L94 70 L26 70 L26 46 C31 46, 31 36, 26 36 Z" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M40 31 L40 59 M50 31 L50 59 M36 40 L54 40 M36 50 L54 50" stroke="#2B4C6F" strokeWidth="1.4" />
          <path d="M74 32 C66 32, 64 42, 69 46 C64 50, 66 60, 74 59 C82 58, 84 33, 74 32 Z" stroke="#8C2D2D" strokeWidth="1.5" />
          <path d="M62 64 L86 64" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      );

    case "pernkopf-atlasi-1937":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" fill="none" aria-hidden="true">
          <path d="M60 22 C50 17, 34 17, 22 21 L22 72 C34 68, 50 68, 60 73 Z" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M60 22 C70 17, 86 17, 98 21 L98 72 C86 68, 70 68, 60 73 Z" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M34 30 C40 36, 40 50, 34 60 M44 30 C38 40, 40 52, 46 58" stroke="#8C2D2D" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M70 32 L88 32 M70 40 L86 40 M70 48 L88 48" stroke="#2B4C6F" strokeWidth="1.2" />
          <rect x="70" y="54" width="16" height="8" stroke="#8C2D2D" strokeWidth="1.2" strokeDasharray="2 2" />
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
