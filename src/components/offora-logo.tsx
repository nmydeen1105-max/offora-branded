import { motion, type MotionProps } from "framer-motion";
import logoUrl from "@/assets/offora-mark.png";

type Props = {
  size?: number;
  className?: string;
  /** Tailwind bg-* utility used as the logo color via CSS mask. */
  colorClass?: string;
} & MotionProps;

/**
 * OFFORA logo rendered via CSS mask so its color always adapts to the
 * current theme — visible dark/green in Day mode and light/green in Night
 * mode. Defaults to `bg-foreground` which inverts automatically.
 */
export function OfforaLogo({
  size = 36,
  className = "",
  colorClass = "bg-foreground",
  ...motionProps
}: Props) {
  return (
    <motion.span
      {...motionProps}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: `url(${logoUrl})`,
        maskImage: `url(${logoUrl})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        ...(motionProps.style ?? {}),
      }}
      className={`inline-block ${colorClass} ${className}`}
      aria-label="OFFORA logo"
      role="img"
    />
  );
}