"use client";

import { useI18n } from "@/components/providers/LanguageProvider";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectList() {
  const { t } = useI18n();

  return (
    <div className="vstack gap-4">
      {t.projects.items.map((item, index) => (
        <ProjectCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
