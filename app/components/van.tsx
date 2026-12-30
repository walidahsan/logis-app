type VanProps = { idPrefix: string };

/**
 * The van stands on 0,0 (bottom of the wheels), is 344 wide and faces right.
 * It comes in two layers so that boxes can be drawn inside it.
 */
export function VanBack({ idPrefix }: VanProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${idPrefix}-beam`}>
          <stop stopColor="#ffd48a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd48a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path data-beam d="M340-58 590-96v96L340-42Z" fill={`url(#${idPrefix}-beam)`} />
      <ellipse cx="172" cy="1" rx="182" ry="7" fill="#02060f" opacity="0.6" />
      <rect y="-184" width="252" height="152" rx="6" fill="#14294c" />
      <path d="M0-108h252M126-184v152" stroke="#1d3a69" strokeWidth="3" />
    </>
  );
}

export function VanFront({ idPrefix }: VanProps) {
  return (
    <>
      <defs>
        <clipPath id={`${idPrefix}-cargo`}>
          <rect y="-184" width="252" height="152" rx="6" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${idPrefix}-cargo)`}>
        <g data-shutter>
          <rect y="-184" width="252" height="152" fill="#f4f8ff" />
          <path d="M0-72h252v40H0Z" fill="#016ddb" />
          <path d="M0-80h252v8H0Z" fill="#38bdf8" />
          <text x="126" y="-131" textAnchor="middle" fontSize="29" fontWeight="900" fill="#0b1528" className="font-display">
            GRAND <tspan fill="#c77d00">HOUSE</tspan>
          </text>
          <text x="126" y="-101" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0b1528" className="font-display">
            REMOVALS
          </text>
        </g>
      </g>
      <rect y="-184" width="252" height="152" rx="6" fill="none" stroke="#dfe9f7" strokeWidth="5" />
      <path d="M256-146h42q12 0 19 13l20 40q8 4 8 16v45h-89Z" fill="#016ddb" />
      <path d="M268-134h27q8 0 12 8l15 32h-54Z" fill="#a9dcfb" />
      <path d="M268-134h12l-12 28Z" fill="#dff3ff" />
      <path d="M270-78h16" stroke="#8fc4fb" strokeWidth="4" strokeLinecap="round" />
      <rect x="333" y="-64" width="11" height="15" rx="4" fill="#ffe7bd" />
      <rect y="-34" width="345" height="11" rx="4" fill="#24406d" />
      {[62, 288].map((cx) => (
        <g key={cx} transform={`translate(${cx} -25)`}>
          <circle r="25" fill="#050b18" />
          <g data-wheel>
            <circle r="13" fill="#93a4c0" />
            <path d="M-13 0h26M0-13v26" stroke="#050b18" strokeWidth="3" />
          </g>
        </g>
      ))}
    </>
  );
}

export function Van({ idPrefix }: VanProps) {
  return (
    <>
      <VanBack idPrefix={idPrefix} />
      <VanFront idPrefix={idPrefix} />
    </>
  );
}
