import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/theme-provider";
import { Cursor } from "@/components/cursor";
import { DotsBackground } from "@/components/dots-background";
import { Intro } from "@/components/intro";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Services } from "@/sections/services";
import { Team } from "@/sections/team";
import { Portfolio } from "@/sections/portfolio";
import { Contact } from "@/sections/contact";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <Intro />
      <Cursor />
      <DotsBackground />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Team />
        <Portfolio />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
