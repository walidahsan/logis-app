import Image from "next/image";
import { site } from "../site";

type LogoProps = {
  /** "light" is the white and gold version for dark backgrounds. */
  tone?: "light" | "original";
  eager?: boolean;
  className?: string;
};

export function Logo({ tone = "light", eager = false, className = "h-10 sm:h-11" }: LogoProps) {
  return (
    <Image
      src={tone === "light" ? "/logo-light.png" : "/logo.png"}
      alt={site.legalName}
      width={800}
      height={150}
      sizes="350px"
      loading={eager ? "eager" : "lazy"}
      className={`w-auto max-w-none ${className}`}
    />
  );
}
