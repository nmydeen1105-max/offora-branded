import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { X, ArrowLeft, Upload } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import w1 from "@/assets/work-1.jpg";
import w2 from "@/assets/work-2.jpg";
import w3 from "@/assets/work-3.jpg";
import w4 from "@/assets/work-4.jpg";
import w5 from "@/assets/work-5.jpg";
import w6 from "@/assets/work-6.jpg";

type Work = {
  id: number;
  img: string;
  title: string;
  tag: string;
  span: string;
  /** Optional video URL — auto-plays muted in card and preview when present. */
  video?: string;
  /** Optional logo URL — rendered inside the card and preview when present. */
  logo?: string;
};

const works: Work[] = [
  { id: 1, img: w1, title: "Halcyon", tag: "Identity · 2024", span: "lg:row-span-2" },
  { id: 2, img: w2, title: "Forigae", tag: "Packaging · 2024", span: "" },
  { id: 3, img: w3, title: "Solas Press", tag: "Editorial · 2023", span: "" },
  { id: 4, img: w4, title: "Murmur", tag: "Motion · 2024", span: "lg:row-span-2" },
  { id: 5, img: w5, title: "Sholiart", tag: "Identity · 2023", span: "" },
  { id: 6, img: w6, title: "Verde", tag: "Digital · 2024", span: "" },
];

export function Portfolio() {
  const [open, setOpen] = useState<(typeof works)[number] | null>(null);

  return (
    <section id="portfolio" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Selected Work" title="A decade of brands, in motion." />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.65, 0, 0.35, 1] }}
          className="mt-6 max-w-2xl text-balance text-sm text-muted-foreground sm:text-base"
        >
          A living archive of logos, motion pieces and brand films designed and
          produced in-house by OFFORA. Hover any project to feel it move.
        </motion.p>

        <div className="mt-20 grid auto-rows-[18rem] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((w, i) => (
            <motion.button
              key={w.id}
              onClick={() => setOpen(w)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: [0.65, 0, 0.35, 1] }}
              className={`group relative overflow-hidden rounded-3xl border border-border bg-surface text-left ${w.span}`}
              data-cursor="hover"
            >
              {w.video ? (
                <video
                  src={w.video}
                  poster={w.img}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              ) : (
                <motion.img
                  src={w.img}
                  alt={w.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              )}
              {w.logo && (
                <motion.img
                  src={w.logo}
                  alt={`${w.title} logo`}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute left-6 top-6 h-10 w-auto max-w-[40%] object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-brand">{w.tag}</div>
                  <div className="mt-1 font-display text-2xl text-foreground">{w.title}</div>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Showcase row — two 9:16 upload slots for our works */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <UploadSlot key={i} index={i} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-background/85 p-6 backdrop-blur-xl"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface-elevated shadow-soft"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top-left animated Back button — always visible */}
              <motion.button
                onClick={() => setOpen(null)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                whileHover={{ x: -4 }}
                whileTap={{ scale: 0.96 }}
                className="group/topback absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-border bg-background/85 py-2 pl-2 pr-4 text-xs uppercase tracking-[0.25em] text-foreground shadow-soft backdrop-blur-xl transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground"
                aria-label="Back to portfolio"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/10 transition-transform duration-500 group-hover/topback:-translate-x-1 group-hover/topback:bg-primary-foreground/25">
                  <ArrowLeft size={13} />
                </span>
                Back
              </motion.button>
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-md transition-colors hover:bg-brand hover:text-primary-foreground"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <div className="relative aspect-video w-full overflow-hidden bg-background">
                {open.video ? (
                  <video
                    src={open.video}
                    poster={open.img}
                    autoPlay
                    controls
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img src={open.img} alt={open.title} className="h-full w-full object-cover" />
                )}
                {open.logo && (
                  <motion.img
                    src={open.logo}
                    alt={`${open.title} logo`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="absolute bottom-5 left-5 h-12 w-auto max-w-[30%] object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                  />
                )}
              </div>
              <div className="p-8">
                <div className="text-[10px] uppercase tracking-[0.3em] text-brand">{open.tag}</div>
                <h3 className="mt-2 font-display text-4xl">{open.title}</h3>
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  A complete brand reimagining — strategy, identity system, motion language and digital
                  surfaces — designed to carry {open.title} into its next chapter.
                </p>

                <motion.button
                  onClick={() => setOpen(null)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                  whileHover={{ x: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="group/back mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-background/60 px-5 py-3 text-xs uppercase tracking-[0.25em] text-foreground backdrop-blur-md transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground"
                  aria-label="Back to portfolio"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/10 transition-transform duration-500 group-hover/back:-translate-x-1 group-hover/back:bg-primary-foreground/20">
                    <ArrowLeft size={14} />
                  </span>
                  Back to Portfolio
                  <span className="h-px w-6 origin-right scale-x-0 bg-current transition-transform duration-500 group-hover/back:scale-x-100" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function UploadSlot({ index }: { index: number }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [media, setMedia] = useState<{ url: string; type: "image" | "video" } | null>(null);

  const onFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setMedia({ url, type: file.type.startsWith("video") ? "video" : "image" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.65, 0, 0.35, 1] }}
      className="group relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface"
      style={{ aspectRatio: "9 / 16" }}
      data-cursor="hover"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const f = e.dataTransfer.files?.[0];
        if (f) onFile(f);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />

      {media ? (
        media.type === "video" ? (
          <video
            src={media.url}
            muted
            loop
            playsInline
            onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
            onMouseLeave={(e) => {
              e.currentTarget.pause();
              e.currentTarget.currentTime = 0;
            }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        ) : (
          <motion.img
            src={media.url}
            alt="Uploaded work"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        )
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background/60 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1"
          >
            <Upload size={18} className="text-brand" />
          </motion.div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-brand">Slot {String(index + 1).padStart(2, "0")}</div>
          <div className="font-display text-xl text-foreground">Add a work</div>
          <p className="max-w-[22ch] text-xs text-muted-foreground">
            Drop a logo, image or video here — 9:16 vertical format preferred.
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-brand">Our Works</div>
          <div className="mt-1 font-display text-2xl text-foreground">
            {media ? "Preview" : "Upload"}
          </div>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:rotate-45"
          aria-label="Upload media"
        >
          ↗
        </button>
      </div>
    </motion.div>
  );
}