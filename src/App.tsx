import { useState } from "react";
import BasicsSection from "./components/BasicsSection";
import BuildDialog from "./components/BuildDialog";
import Hero from "./components/Hero";
import ProjectCatalog from "./components/ProjectCatalog";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import StarterKit from "./components/StarterKit";
import type { Project } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <ProjectCatalog onOpen={setSelectedProject} />
        <BasicsSection />
        <StarterKit />
      </main>
      <SiteFooter />
      <BuildDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
