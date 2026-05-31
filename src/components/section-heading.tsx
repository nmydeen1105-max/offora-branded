import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const words = title.split(" ");

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start"}`}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span className="h-px w-8 bg-brand" />
          {eyebrow}
        </motion.div>
      )}
      <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
        {words.map((w, i) => (
          <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
            <motion.span
              initial={{ y: "110%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{
                duration: 0.9,
                delay: 0.1 + i * 0.08,
                ease: [0.65, 0, 0.35, 1],
              }}
              className="inline-block"
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}