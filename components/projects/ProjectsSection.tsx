"use client";

import ProjectList from "@/components/projects/ProjectList";
import ProjectsCta from "@/components/projects/ProjectsCta";
import ProjectsIntro from "@/components/projects/ProjectsIntro";
import ProjectsThemes from "@/components/projects/ProjectsThemes";
import { useI18n } from "@/components/providers/LanguageProvider";
import "./projects.css";

export default function ProjectsSection() {
  const { t } = useI18n();

  return (
    <>
      <ProjectsIntro />
      <section className="projects-list-section" aria-label="Selected projects">
        <div className="container">
          <div className="projects-list-header">
            <h2 className="projects-list-title">{t.projects.list.title}</h2>
            <p className="projects-list-lead">{t.projects.list.lead}</p>
          </div>
          <ProjectList />
        </div>
      </section>
      <ProjectsThemes />
      <ProjectsCta />
    </>
  );
}
