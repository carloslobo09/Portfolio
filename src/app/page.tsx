import { About } from "@/components/About";
import { AdaCase } from "@/components/AdaCase";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { ProjectList } from "@/components/ProjectList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StackSection } from "@/components/StackSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <AdaCase />
        <ProjectList />
        <About />
        <Experience />
        <Education />
        <StackSection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
