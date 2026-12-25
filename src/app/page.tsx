import { getParsedResume } from "@/lib/resumeLatex";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding";
import { Projects } from "@/components/Projects";
import { Stats } from "@/components/Stats";
import { Contact } from "@/components/Contact";
import { HireMeModal } from "@/components/HireMeModal";
import { CSquareModal } from "@/components/CSquareModal";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const parsed = getParsedResume();
  const resumeSummary = {
    source: parsed.source,
    name: parsed.name,
    tagline: parsed.tagline,
    contact: parsed.contact,
    sections: parsed.sections,
    updatedAt: parsed.updatedAt,
  };

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <CurrentlyBuilding />
        <Projects />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <HireMeModal resume={resumeSummary} />
      <CSquareModal />
    </>
  );
}
