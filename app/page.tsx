import { getHeroImages } from "@/lib/hero";
import { getProjectsManifest } from "@/lib/projects";
import HomeClient from "./HomeClient";

export default function Home() {
  const heroImages = getHeroImages();
  const projectsManifest = getProjectsManifest();

  return (
    <HomeClient
      heroImages={heroImages}
      projects={projectsManifest.projects}
      projectsDescription={projectsManifest.description}
    />
  );
}
