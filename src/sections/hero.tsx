import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { OfforaLogo } from "@/components/offora-logo";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-brand/20 blur-3xl animate-blob"
      />
      <motion.div
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-40 bottom-10 h-[24rem] w-[24rem] rounded-full bg-brand/15 blur-3xl animate-blob"
      />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.4, ease: [0.65, 0, 0.35, 1] }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24"
        >
          <span className="absolute h-24 w-24 rounded-full bg-brand/30 blur-3xl sm:h-32 sm:w-32" />
          <OfforaLogo
            size={96}
            colorClass="bg-foreground"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground backdrop-blur-md"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          A branding powerhouse · est. 2019
        </motion.div>

        <h1 className="font-display text-[16vw] leading-[0.92] tracking-tight text-foreground sm:text-[12vw] md:text-[10rem] lg:text-[12rem]">
          {"OFFORA".split("").map((c, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1.1,
                  delay: 2.2 + i * 0.07,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="inline-block"
              >
                {c}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 3 }}
          className="mx-auto mt-8 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          We craft brand worlds that move — uniting strategy, identity, motion and growth
          into a single living experience for the world&apos;s most ambitious companies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 3.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
          >
            <span className="absolute inset-0 -translate-x-full bg-brand transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative">Build Your Brand</span>
            <ArrowUpRight size={16} className="relative transition-transform group-hover:rotate-45" />
          </a>
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/60 px-7 py-4 text-sm text-foreground backdrop-blur-md transition-colors hover:border-brand"
          >
            See our work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.6 }}
          className="mt-24 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="block h-8 w-px bg-gradient-to-b from-brand to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}