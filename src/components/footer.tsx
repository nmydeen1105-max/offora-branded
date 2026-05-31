import { ArrowUp } from "lucide-react";

const links = ["About", "Services", "Team", "Portfolio", "Contact"];
const socials = ["Twitter", "LinkedIn", "Instagram", "Gmail"];

export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 pb-10 pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-5xl tracking-tight text-foreground sm:text-6xl">
              Let&apos;s build something
              <br />
              <span className="text-brand">unforgettable.</span>
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
            >
              hello@offora.studio →
            </a>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Navigate</div>
            <ul className="mt-5 space-y-2">
              {links.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="group inline-flex items-center text-foreground/80 transition-colors hover:text-brand"
                  >
                    <span className="mr-2 inline-block h-px w-3 bg-current opacity-0 transition-all group-hover:w-6 group-hover:opacity-100" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Social</div>
            <ul className="mt-5 space-y-2">
              {socials.map((l) => (
                <li key={l}>
                  <a href="#" className="text-foreground/80 transition-colors hover:text-brand">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} OFFORA Studio. All rights reserved.
          </div>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-brand"
          >
            Back to top
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all group-hover:border-brand group-hover:-translate-y-1">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}