import type { ReactNode } from "react";

/** Every piece is drawn standing on 0,0: x is centred, y goes up from the floor. */
export const furniture: Record<string, ReactNode> = {
  sofa: (
    <>
      <path d="M-58-8v8M58-8v8" stroke="#e8c9a0" strokeWidth="5" />
      <rect x="-60" y="-62" width="120" height="50" rx="12" fill="#016ddb" />
      <rect x="-52" y="-34" width="51" height="22" rx="6" fill="#2f8df0" />
      <rect x="1" y="-34" width="51" height="22" rx="6" fill="#2f8df0" />
      <rect x="-70" y="-44" width="22" height="38" rx="9" fill="#2580e6" />
      <rect x="48" y="-44" width="22" height="38" rx="9" fill="#2580e6" />
      <rect x="-40" y="-52" width="24" height="22" rx="5" fill="#ffd48a" transform="rotate(-12 -28 -41)" />
    </>
  ),
  lamp: (
    <>
      <path d="M0 0v-84" stroke="#e8eef8" strokeWidth="4" />
      <path d="M-14 0h28" stroke="#e8eef8" strokeWidth="5" strokeLinecap="round" />
      <path d="M-13-112h26l9 32h-44Z" fill="#ffd48a" />
    </>
  ),
  table: (
    <>
      <path d="M-46 0v-46M46 0v-46" stroke="#a9713b" strokeWidth="6" />
      <rect x="-58" y="-54" width="116" height="9" rx="3" fill="#dba66e" />
      <path d="M-24 0v-30h22V0M-24-30v-34" stroke="#38bdf8" strokeWidth="5" fill="none" strokeLinejoin="round" />
      <path d="M10-54q-9-20 0-20h12q9 0 0 20Z" fill="#f4f8ff" />
      <path d="M16-74v-14M16-82l-9-8M16-80l9-10" stroke="#4fae7b" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  fridge: (
    <>
      <rect x="-24" y="-108" width="48" height="108" rx="6" fill="#dfe9f7" />
      <path d="M-24-68h48" stroke="#93a4c0" strokeWidth="3" />
      <path d="M-15-92v14M-15-58v22" stroke="#6d80a0" strokeWidth="4" strokeLinecap="round" />
      <rect x="2" y="-58" width="13" height="15" fill="#ffd48a" />
    </>
  ),
  bed: (
    <>
      <path d="M-68 0v-66" stroke="#a9713b" strokeWidth="9" strokeLinecap="round" />
      <path d="M66 0v-34" stroke="#a9713b" strokeWidth="8" strokeLinecap="round" />
      <rect x="-66" y="-34" width="132" height="22" rx="4" fill="#f4f8ff" />
      <path d="M-22-40h78q10 0 10 10v18h-96v-20q0-8 8-8Z" fill="#38bdf8" />
      <path d="M-22-40h22v28h-30v-20q0-8 8-8Z" fill="#8fdafb" />
      <rect x="-60" y="-48" width="34" height="16" rx="7" fill="#ffffff" />
    </>
  ),
  wardrobe: (
    <>
      <path d="M-22 0v-8M22 0v-8" stroke="#8a5727" strokeWidth="6" />
      <rect x="-30" y="-118" width="60" height="112" rx="4" fill="#c98f55" />
      <path d="M0-118v112" stroke="#8a5727" strokeWidth="3" />
      <path d="M-6-66v14M6-66v14" stroke="#ffe7bd" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  desk: (
    <>
      <path d="M-46 0v-48M46 0v-48" stroke="#93a4c0" strokeWidth="5" />
      <rect x="-56" y="-55" width="112" height="8" rx="3" fill="#dba66e" />
      <path d="M-4-55v-10" stroke="#e8eef8" strokeWidth="6" />
      <rect x="-32" y="-98" width="56" height="35" rx="4" fill="#e8eef8" />
      <rect x="-28" y="-94" width="48" height="27" rx="2" fill="#016ddb" />
      <path d="M-22-86h20M-22-78h32" stroke="#a9dcfb" strokeWidth="3" strokeLinecap="round" />
      <rect x="34" y="-68" width="11" height="13" rx="2" fill="#ffd48a" />
    </>
  ),
  plant: (
    <>
      <path d="M0-28q-4-30-26-40 2 28 26 40ZM0-28q2-44 14-60 12 32-14 60ZM0-28q10-22 28-26-4 22-28 26Z" fill="#4fae7b" />
      <path d="M0-28q-8-32-2-62 12 30 2 62Z" fill="#6cc896" />
      <path d="M-17-30h34l-5 30h-24Z" fill="#f4f8ff" />
    </>
  ),
};

export function Box({ w = 52, h = 54, label }: { w?: number; h?: number; label?: string }) {
  return (
    <>
      <rect x={-w / 2} y={-h} width={w} height={h} rx="2" fill="#c98f55" />
      <rect x={-w / 2} y={-h} width={w} height="9" fill="#dba66e" />
      <rect x="-6" y={-h} width="12" height={h * 0.42} fill="#f3d9b0" />
      {label && (
        <text y="-11" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#4a2c0e">
          {label}
        </text>
      )}
    </>
  );
}
