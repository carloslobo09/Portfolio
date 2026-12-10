import { AdaCase } from "@/components/AdaCase";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { ProjectList } from "@/components/ProjectList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StackSection } from "@/components/StackSection";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <AdaCase />
        <ProjectList />
        <Timeline />
        <StackSection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
