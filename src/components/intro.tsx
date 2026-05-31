import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { OfforaLogo } from "./offora-logo";

export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-brand"
          />
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
              className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-brand/30 blur-2xl" />
              <OfforaLogo size={112} colorClass="bg-foreground" className="relative" />
            </motion.div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-110%" }}
                transition={{ duration: 1, ease: [0.65, 0, 0.35, 1], delay: 0.5 }}
                className="font-display text-5xl tracking-tight text-foreground sm:text-7xl md:text-8xl"
              >
                OFFORA<span className="text-brand">.</span>
              </motion.h1>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}