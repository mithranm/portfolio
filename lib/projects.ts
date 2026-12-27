import fs from "node:fs";
import path from "node:path";

export type ProjectItem = {
  file: string;
  url: string;
  title: string;
  description: string;
};

export type ProjectsManifest = {
  description: string;
  projects: ProjectItem[];
};

export function getProjectsManifest(): ProjectsManifest {
  const manifestPath = path.join(process.cwd(), "public", "projects", "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    return { description: "", projects: [] };
  }

  try {
    const raw = fs.readFileSync(manifestPath, "utf8");
    const data = JSON.parse(raw);
    const projects = Array.isArray(data?.projects)
      ? data.projects.map(
          (project: { file?: string; url?: string; title?: string; description?: string }) => ({
            file: project.file || "",
            url: project.url || "",
            title: project.title || "",
            description: project.description || "",
          }),
        )
      : [];

    return {
      description: typeof data?.description === "string" ? data.description : "",
      projects,
    };
  } catch {
    return { description: "", projects: [] };
  }
}
