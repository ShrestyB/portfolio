import Chrome from "@/components/deck/Chrome";
import DeckProvider from "@/components/deck/Deck";
import Cursor from "@/components/fx/Cursor";
import Intro from "@/components/fx/Intro";
import Background from "@/components/scenes/Background";
import Contact from "@/components/scenes/Contact";
import Experience from "@/components/scenes/Experience";
import Hello from "@/components/scenes/Hello";
import Impact from "@/components/scenes/Impact";
import Projects from "@/components/scenes/Projects";
import Skills from "@/components/scenes/Skills";

// The site is a run of full-screen scenes. On big screens they play one at a time (see deck/Deck.tsx);
// on phones and with reduced motion they stack into a normal scrolling page.
export default function Home() {
  return (
    <DeckProvider>
      <Chrome />
      <main id="main" className="deck-stage">
        <Hello />
        <Impact />
        <Experience />
        <Skills />
        <Background />
        <Projects />
        <Contact />
      </main>
      <Intro />
      <Cursor />
    </DeckProvider>
  );
}
