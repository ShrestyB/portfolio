import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import SkillsBackground from "@/components/SkillsBackground";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Experience />
        <SkillsBackground />
        <Projects />
      </main>
      {/* Closing band: the `dark` class swaps in the dark palette here, so the page ends on a strong contrast. */}
      <div className="dark dots bg-bg text-ink">
        <Contact />
        <footer className="border-t-2 border-line">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-8 font-mono text-xs text-muted sm:px-6 lg:px-10">
            <p>{site.footer}</p>
            <p>Built with Next.js and Tailwind</p>
          </div>
        </footer>
      </div>
      <BackToTop />
    </>
  );
}
