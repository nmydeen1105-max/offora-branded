import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Instagram, Linkedin, X, ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";
import t5 from "@/assets/team-5.jpg";
import t6 from "@/assets/team-6.jpg";
import t7 from "@/assets/team-7.jpg";

type Member = {
  name: string;
  role: string;
  img: string;
  mail: string;
  about: string;
  instagram: string;
  linkedin: string;
};

const team: Member[] = [
  {
    name: "Amara Vale",
    role: "CEO & Founder",
    img: t1,
    mail: "amara@offora.studio",
    about:
      "Amara founded OFFORA to build brand worlds that move. She leads vision, partnerships and the studio's long view.",
    instagram: "@amara.vale",
    linkedin: "in/amaravale",
  },
  {
    name: "Kai Nakamura",
    role: "CTO",
    img: t2,
    mail: "kai@offora.studio",
    about:
      "Kai architects the digital systems behind every OFFORA brand — from design tokens to deploy pipelines.",
    instagram: "@kai.builds",
    linkedin: "in/kainakamura",
  },
  {
    name: "Lina Petrov",
    role: "Creative Director",
    img: t3,
    mail: "lina@offora.studio",
    about:
      "Lina shapes the visual identity of every project — type, color, image and the quiet space between them.",
    instagram: "@lina.petrov",
    linkedin: "in/linapetrov",
  },
  {
    name: "Marcus Reid",
    role: "Head of Strategy",
    img: t4,
    mail: "marcus@offora.studio",
    about:
      "Marcus turns ambition into positioning. He guides clients from blank page to a story worth telling.",
    instagram: "@marcus.reid",
    linkedin: "in/marcusreid",
  },
  {
    name: "Sasha Okafor",
    role: "CTT & Tech Lead",
    img: t5,
    mail: "sasha@offora.studio",
    about:
      "Sasha leads our technology craft — bridging creative intent with performance, accessibility and scale.",
    instagram: "@sasha.okafor",
    linkedin: "in/sashaokafor",
  },
  {
    name: "Elias Hartwell",
    role: "Design Director",
    img: t6,
    mail: "elias@offora.studio",
    about:
      "Elias directs design across surfaces — print, screen and motion — keeping every detail in tune.",
    instagram: "@elias.hartwell",
    linkedin: "in/eliashartwell",
  },
  {
    name: "Noor Aziz",
    role: "Head of Motion",
    img: t7,
    mail: "noor@offora.studio",
    about:
      "Noor designs how brands move. From micro-interactions to title sequences, she makes identity feel alive.",
    instagram: "@noor.motion",
    linkedin: "in/nooraziz",
  },
];

export function Team() {
  const [open, setOpen] = useState<Member | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="team" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="The People" title="Builders, thinkers and quiet obsessives." />

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.65, 0, 0.35, 1] }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface">
                <motion.img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={640}
                  height={800}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-90" />
                <button
                  onClick={() => setOpen(m)}
                  className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-brand hover:text-primary-foreground"
                  aria-label={`Open ${m.name} profile`}
                >
                  <Mail size={16} />
                </button>
              </div>
              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-xl">{m.name}</h3>
                  <span className="font-display text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                <button
                  onClick={() => setOpen(m)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-brand"
                >
                  Get in touch <span>→</span>
                </button>
              </div>
            </motion.div>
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
            className="fixed inset-0 z-[120] flex items-center justify-center bg-background/85 p-4 backdrop-blur-xl sm:p-6"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
              className="relative grid w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-surface-elevated shadow-soft sm:aspect-square sm:grid-cols-[6fr_5fr]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-md transition-colors hover:bg-brand hover:text-primary-foreground"
                aria-label="Close"
              >
                <X size={16} />
              </button>

              {/* Animated Back button — top-left, clearly visible */}
              <motion.button
                onClick={() => setOpen(null)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                whileHover={{ x: -4 }}
                whileTap={{ scale: 0.96 }}
                className="group/back absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-border bg-background/85 py-2 pl-2 pr-4 text-[10px] uppercase tracking-[0.25em] text-foreground shadow-soft backdrop-blur-xl transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground"
                aria-label="Back to team"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/10 transition-transform duration-500 group-hover/back:-translate-x-1 group-hover/back:bg-primary-foreground/25">
                  <ArrowLeft size={13} />
                </span>
                Back
              </motion.button>

              {/* LEFT — details */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
                }}
                className="order-2 flex flex-col justify-center gap-4 p-6 sm:order-1 sm:p-8"
              >
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  className="text-[10px] uppercase tracking-[0.3em] text-brand"
                >
                  {open.role}
                </motion.div>
                <motion.h3
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  className="font-display text-3xl leading-tight sm:text-4xl"
                >
                  {open.name}
                </motion.h3>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  className="text-sm text-muted-foreground"
                >
                  {open.about}
                </motion.p>

                <motion.div
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  className="mt-1 grid gap-2 text-xs sm:text-sm"
                >
                  <a
                    href={`https://instagram.com/${open.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group/row flex items-center justify-between rounded-xl border border-border bg-background/40 px-3 py-2 backdrop-blur-md transition-colors hover:border-brand"
                  >
                    <span className="flex items-center gap-3">
                      <Instagram size={14} className="text-brand" />
                      <span className="text-foreground">{open.instagram}</span>
                    </span>
                    <span className="text-muted-foreground transition-transform group-hover/row:translate-x-1">→</span>
                  </a>
                  <a
                    href={`https://linkedin.com/${open.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group/row flex items-center justify-between rounded-xl border border-border bg-background/40 px-3 py-2 backdrop-blur-md transition-colors hover:border-brand"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin size={14} className="text-brand" />
                      <span className="text-foreground">{open.linkedin}</span>
                    </span>
                    <span className="text-muted-foreground transition-transform group-hover/row:translate-x-1">→</span>
                  </a>
                </motion.div>

                <motion.a
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  href={`mailto:${open.mail}`}
                  className="group/cta mt-1 inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-5 py-2.5 text-xs text-background transition-transform hover:scale-[1.03]"
                >
                  <Mail size={13} />
                  Contact {open.name.split(" ")[0]}
                  <span className="transition-transform group-hover/cta:translate-x-1">→</span>
                </motion.a>
              </motion.div>

              {/* RIGHT — photo */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                className="relative order-1 aspect-square w-full overflow-hidden sm:order-2 sm:aspect-auto sm:h-full"
              >
                <img src={open.img} alt={open.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent sm:bg-gradient-to-l sm:from-transparent sm:to-surface-elevated/40" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}