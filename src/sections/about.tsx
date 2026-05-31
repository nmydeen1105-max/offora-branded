import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Cpu, LineChart, Layers } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const pillars = [
  { k: "01", t: "Identity", d: "Crafted marks, voice and visual systems that endure." },
  { k: "02", t: "Motion", d: "Brands that breathe — kinetic identity from the start." },
  { k: "03", t: "Growth", d: "Strategy and creative woven for compounding impact." },
];

const techPillars = [
  {
    icon: Code2,
    title: "UI / UX as Identity",
    desc: "Websites, apps and product surfaces are no longer marketing — they are the brand. We design interfaces with the same rigor as a logo system.",
  },
  {
    icon: Layers,
    title: "Digital Systems",
    desc: "Design tokens, component libraries and motion grammars that scale across every platform — from landing pages to native apps.",
  },
  {
    icon: LineChart,
    title: "Data & Automation",
    desc: "Analytics, A/B systems and automated content pipelines turn brand presence into measurable, compounding growth.",
  },
  {
    icon: Cpu,
    title: "Functional Branding",
    desc: "A brand isn't only how it looks — it's how it loads, responds and adapts. We engineer experiences that feel as good as they look.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden px-6 py-32 md:py-44">
      <motion.div style={{ y }} aria-hidden className="pointer-events-none absolute right-[-10%] top-1/4 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeading eyebrow="Who We Are" title="A studio for brands that refuse to stand still." />
        </div>

        <div className="space-y-10 md:col-span-6 md:col-start-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="text-xl leading-relaxed text-foreground/90"
          >
            OFFORA is a branding powerhouse built for a world in motion. We translate
            ambition into <span className="text-brand">identity</span>, identity into
            <span className="text-brand"> experience</span>, and experience into
            <span className="text-brand"> growth</span>.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-base leading-relaxed text-muted-foreground"
          >
            From quiet strategy rooms to kinetic launch films, every detail is designed
            to make your brand felt — not just seen. We work in long arcs, not deliverables.
          </motion.p>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {pillars.map((p, i) => (
              <motion.div
                key={p.k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group bg-surface-elevated p-6 transition-colors hover:bg-accent"
              >
                <div className="font-display text-xs text-brand">{p.k}</div>
                <div className="mt-3 font-display text-2xl">{p.t}</div>
                <div className="mt-2 text-sm text-muted-foreground">{p.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Branding × Technology block */}
      <div className="relative mx-auto mt-32 max-w-7xl md:mt-40">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/60 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Branding × Technology
            </motion.div>

            <h3 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              {"Where brand meets ".split(" ").map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={{ y: "110%" }}
                    whileInView={{ y: "0%" }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: [0.65, 0, 0.35, 1] }}
                    className="mr-3 inline-block"
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
              <span className="inline-block overflow-hidden align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
                  className="inline-block bg-gradient-to-r from-brand via-foreground to-brand bg-clip-text text-transparent"
                >
                  technology.
                </motion.span>
              </span>
            </h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground"
            >
              We don&apos;t just design how a brand looks — we engineer how it
              behaves. Every interface, every interaction and every digital
              touchpoint is part of the brand we build.
            </motion.p>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {techPillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.65, 0, 0.35, 1] }}
                    whileHover={{ y: -4 }}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-surface-elevated p-6 transition-colors hover:border-brand"
                  >
                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand/0 blur-2xl transition-all duration-700 group-hover:bg-brand/30" />
                    <div className="relative flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-foreground transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={18} />
                      </span>
                      <h4 className="font-display text-lg text-foreground">{p.title}</h4>
                    </div>
                    <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
                      {p.desc}
                    </p>
                    <div className="mt-5 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-brand to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}