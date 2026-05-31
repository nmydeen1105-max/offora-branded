import { motion } from "framer-motion";

type Props = {
  size?: number;
  className?: string;
  spin?: boolean;
};

/**
 * Animated OFFORA logo mark — circle + growth arrow + camera aperture.
 * Uses currentColor so it adapts to light/dark theme.
 */
export function LogoMark({ size = 28, className = "", spin = false }: Props) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.08, rotate: 6 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {/* Outer ring with gap for arrow */}
      <motion.circle
        cx="50"
        cy="50"
        r="36"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="180 230"
        strokeDashoffset="0"
        variants={{
          hidden: { pathLength: 0, opacity: 0, rotate: -90 },
          visible: { pathLength: 1, opacity: 1, rotate: 0 },
        }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        style={{ transformOrigin: "50% 50%" }}
      />

      {/* Growth arrow shooting up-right */}
      <motion.g
        variants={{
          hidden: { opacity: 0, x: -8, y: 8 },
          visible: { opacity: 1, x: 0, y: 0 },
        }}
        transition={{ duration: 0.7, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
      >
        <path
          d="M58 56 L86 28"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M70 24 L88 24 L88 42"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </motion.g>

      {/* Camera aperture (rotating) */}
      <motion.g
        style={{ transformOrigin: "50% 55%" }}
        animate={spin ? { rotate: 360 } : { rotate: 0 }}
        transition={
          spin
            ? { duration: 12, repeat: Infinity, ease: "linear" }
            : { duration: 0.6 }
        }
      >
        <motion.circle
          cx="50"
          cy="55"
          r="13"
          stroke="currentColor"
          strokeWidth="3.5"
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: { scale: 1, opacity: 1 },
          }}
          transition={{ duration: 0.5, delay: 0.9, type: "spring", stiffness: 220, damping: 14 }}
          style={{ transformOrigin: "50% 55%" }}
        />
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <motion.path
            key={deg}
            d="M50 55 L50 47 L56 50 Z"
            fill="currentColor"
            style={{ transformOrigin: "50% 55%", transform: `rotate(${deg}deg)` }}
            variants={{
              hidden: { opacity: 0, scale: 0 },
              visible: { opacity: 1, scale: 1 },
            }}
            transition={{ duration: 0.35, delay: 1.05 + i * 0.05 }}
          />
        ))}
      </motion.g>
    </motion.svg>
  );
}