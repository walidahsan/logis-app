import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";

const base =
  "group inline-flex cursor-pointer items-center font-bold whitespace-nowrap transition-[background-color,border-color,box-shadow,translate] duration-300 active:translate-y-px motion-reduce:transition-none";

const tones = {
  gold: "bg-gold text-[#0b1528] shadow-[inset_0_1px_0_rgb(255_255_255/0.55),0_8px_20px_-10px_rgb(0_0_0/0.7)] hover:bg-[#ffc14d] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.55),0_12px_24px_-10px_rgb(0_0_0/0.8)]",
  navy: "bg-[#0b1f42] text-white hover:bg-[#12305f]",
};

const arrowTones = {
  gold: "bg-[#0b1528] text-gold",
  navy: "bg-gold text-[#0b1528]",
};

const sizes = {
  sm: { button: "h-11 gap-3 rounded-xl pr-1.5 pl-4 text-sm", arrow: "size-8 rounded-lg" },
  lg: { button: "h-14 gap-5 rounded-2xl pr-2 pl-6 text-lg", arrow: "size-10 rounded-xl" },
};

type Look = { tone?: keyof typeof tones; size?: keyof typeof sizes; className?: string; children: ReactNode };

function look({ tone = "gold", size = "lg", className = "" }: Omit<Look, "children">) {
  return `${base} ${tones[tone]} ${sizes[size].button} ${className}`;
}

/** On hover the arrow leaves to the right and a second one follows it in. */
function Arrow({ tone = "gold", size = "lg" }: Pick<Look, "tone" | "size">) {
  const slide =
    "col-start-1 row-start-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden ${arrowTones[tone]} ${sizes[size].arrow}`} aria-hidden="true">
      <span className={`${slide} group-hover:translate-x-[250%]`}>
        <ArrowIcon />
      </span>
      <span className={`${slide} -translate-x-[250%] group-hover:translate-x-0`}>
        <ArrowIcon />
      </span>
    </span>
  );
}

export function ButtonLink({ href, children, onClick, ...rest }: Look & { href: string; onClick?: () => void }) {
  return (
    <a href={href} onClick={onClick} data-surface={rest.tone === "navy" ? "dark" : "light"} className={look(rest)}>
      {children}
      <Arrow {...rest} />
    </a>
  );
}

export function SubmitButton({ children, ...rest }: Look) {
  return (
    <button type="submit" data-surface={rest.tone === "navy" ? "dark" : "light"} className={look(rest)}>
      {children}
      <Arrow {...rest} />
    </button>
  );
}

/** Quiet partner to the gold button. */
export function OutlineLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-14 items-center gap-3 rounded-2xl border border-[#4a659a] bg-[#0b1f42]/70 px-4 text-lg font-bold whitespace-nowrap text-white sm:px-6 transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0b1528]"
    >
      {children}
    </a>
  );
}
