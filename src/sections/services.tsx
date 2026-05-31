import { motion } from "framer-motion";
import { Compass, Palette, Globe, TrendingUp, Sparkles, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import imgStrategy from "@/assets/svc-strategy.jpg";
import imgVisual from "@/assets/svc-visual.jpg";
import imgDigital from "@/assets/svc-digital.jpg";
import imgGrowth from "@/assets/svc-growth.jpg";
import imgMotion from "@/assets/svc-motion.jpg";
import imgConsulting from "@/assets/svc-consulting.jpg";

const services = [
  {
    icon: Compass,
    title: "Brand Strategy",
    desc: "Positioning, narrative and architecture that gives every decision a north star.",
    exampleBrand: "Rolls-Royce",
    example:
      "Positions itself as “luxury without noise” — selling silence, prestige and timeless engineering instead of speed or specs.",
    image: imgStrategy,
    accent: "from-amber-400/40 via-rose-500/30 to-fuchsia-500/30",
  },
  {
    icon: Palette,
    title: "Visual Branding",
    desc: "Logos, type systems and identity worlds engineered to be unmistakable.",
    exampleBrand: "Apple",
    example:
      "Minimal design, restrained palette and consistent visual grammar across products, packaging, retail and the web.",
    image: imgVisual,
    accent: "from-rose-300/40 via-pink-400/30 to-orange-300/30",
  },
  {
    icon: Globe,
    title: "Digital Branding",
    desc: "Websites and product surfaces that turn curiosity into conviction.",
    exampleBrand: "Nike",
    example:
      "Carries the same bold identity across web, app, social and digital ads — a single voice in every pixel.",
    image: imgDigital,
    accent: "from-orange-500/40 via-amber-500/30 to-red-500/30",
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    desc: "Performance creative and channel strategy for compounding traction.",
    exampleBrand: "Spotify",
    example:
      "Uses personalized recommendations and data-driven campaigns like Wrapped to turn listeners into evangelists.",
    image: imgGrowth,
    accent: "from-emerald-400/40 via-teal-400/30 to-fuchsia-500/30",
  },
  {
    icon: Sparkles,
    title: "Motion Identity",
    desc: "Kinetic systems, launch films and micro-interactions that feel alive.",
    exampleBrand: "Google",
    example:
      "Subtle animations in logos, loading states and UI motion give the brand a living, breathing personality.",
    image: imgMotion,
    accent: "from-blue-500/40 via-violet-500/30 to-emerald-400/30",
  },
  {
    icon: MessageCircle,
    title: "Brand Consulting",
    desc: "Embedded advisory for founders and teams scaling their brand internally.",
    exampleBrand: "Coca-Cola",
    example:
      "Maintains emotional storytelling and brand consistency across decades, markets and campaigns.",
    image: imgConsulting,
    accent: "from-red-500/40 via-rose-500/30 to-amber-400/30",
  },
];

export function Services() {
  return (
    <section id="services" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="What We Do" title="Six disciplines. One brand engine." />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.65, 0, 0.35, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                tabIndex={0}
                className="group relative isolate min-h-[22rem] overflow-hidden rounded-3xl border border-border bg-surface-elevated p-8 shadow-sm transition-all duration-500 hover:border-brand hover:shadow-2xl focus-within:border-brand focus:outline-none"
              >
                {/* Default state */}
                <div className="relative z-10 transition-all duration-500 group-hover:-translate-y-3 group-hover:opacity-0 group-focus-within:-translate-y-3 group-focus-within:opacity-0">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-foreground transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={20} />
                  </div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <h3 className="font-display text-2xl text-foreground">{s.title}</h3>
                    <span className="font-display text-xs text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  <div className="mt-6 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-brand to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                </div>

                {/* Hover / focus reveal: rich panel with image + colourful accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 flex flex-col opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                >
                  {/* Image */}
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={s.image}
                      alt={`${s.exampleBrand} example`}
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="h-full w-full scale-110 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-100 group-focus-within:scale-100"
                    />
                    {/* Colourful accent overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${s.accent} mix-blend-overlay`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-elevated via-surface-elevated/60 to-transparent" />
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-md">
                        <Icon size={13} />
                      </span>
                      <span className="rounded-full bg-background/80 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-brand backdrop-blur-md">
                        Case in point
                      </span>
                    </div>
                    <span className="absolute right-5 top-5 font-display text-xs text-foreground/80">
                      0{i + 1}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="relative flex-1 p-7">
                    <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0">
                      <h4 className="font-display text-3xl leading-tight text-foreground">
                        {s.exampleBrand}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {s.example}
                      </p>
                      <div className="mt-5 flex items-center gap-3">
                        <span className="h-px w-12 bg-brand" />
                        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                          {s.title}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}