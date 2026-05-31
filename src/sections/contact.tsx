import { motion } from "framer-motion";
import { Twitter, Linkedin, Instagram, Mail, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";

const socials = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Mail, label: "Gmail", href: "mailto:hello@offora.studio" },
];

const supports = [
  { label: "New Projects", mail: "hello@offora.studio" },
  { label: "Press & Media", mail: "press@offora.studio" },
  { label: "Careers", mail: "join@offora.studio" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Let's Talk" title="Tell us where your brand is heading." />

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="space-y-6 md:col-span-7"
          >
            {[
              { id: "name", label: "Your name", type: "text" },
              { id: "email", label: "Email", type: "email" },
              { id: "company", label: "Company", type: "text" },
            ].map((f) => (
              <div key={f.id} className="group relative">
                <input
                  id={f.id}
                  type={f.type}
                  required
                  placeholder=" "
                  className="peer block w-full border-0 border-b border-border bg-transparent px-0 py-4 text-foreground placeholder-transparent transition-colors focus:border-brand focus:outline-none focus:ring-0"
                />
                <label
                  htmlFor={f.id}
                  className="pointer-events-none absolute left-0 top-4 text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-1 peer-focus:text-xs peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-1 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {f.label}
                </label>
              </div>
            ))}
            <div className="group relative">
              <textarea
                id="msg"
                required
                rows={4}
                placeholder=" "
                className="peer block w-full resize-none border-0 border-b border-border bg-transparent px-0 py-4 text-foreground placeholder-transparent transition-colors focus:border-brand focus:outline-none focus:ring-0"
              />
              <label
                htmlFor="msg"
                className="pointer-events-none absolute left-0 top-4 text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-1 peer-focus:text-xs peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-1 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Tell us about your project
              </label>
            </div>

            <button
              type="submit"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
            >
              <span className="absolute inset-0 -translate-x-full bg-brand transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">{sent ? "Message sent ✓" : "Send Message"}</span>
              <ArrowUpRight size={16} className="relative transition-transform group-hover:rotate-45" />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="space-y-10 md:col-span-5"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Direct lines</div>
              <div className="mt-6 space-y-5">
                {supports.map((s) => (
                  <a
                    key={s.label}
                    href={`mailto:${s.mail}`}
                    className="group flex items-center justify-between border-b border-border pb-4 transition-colors hover:border-brand"
                  >
                    <div>
                      <div className="text-sm text-muted-foreground">{s.label}</div>
                      <div className="font-display text-lg transition-colors group-hover:text-brand">{s.mail}</div>
                    </div>
                    <ArrowUpRight size={18} className="text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-brand" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Find us</div>
              <div className="mt-5 flex gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-elevated text-foreground transition-all hover:border-brand hover:text-brand"
                    >
                      <span className="absolute inset-0 scale-0 rounded-full bg-brand/10 transition-transform duration-500 group-hover:scale-100" />
                      <Icon size={18} className="relative transition-transform group-hover:-translate-y-0.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}