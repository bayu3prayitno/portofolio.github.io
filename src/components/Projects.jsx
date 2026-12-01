import { useLanguage } from "../contexts/LanguageContext";
import ProjectBook from "./home/ProjectBook";

export default function Projects() {
  const { t } = useLanguage();
  const { items, titlePrefix, titleHighlight, previousProject, nextProject } = t.projects;

  if (!items.length) return null;

  return (
    <div className="px-[10px] pb-[10px]">
      <section id="projects" aria-labelledby="projects-heading" className="tile tile-projects scroll-mt-[10px] px-4 py-5 sm:px-7 sm:py-7">
        <h2 id="projects-heading" className="display-title text-center text-3xl sm:text-4xl">
          {titlePrefix} {titleHighlight}
        </h2>
        <ProjectBook items={items} labels={{ previous: previousProject, next: nextProject }} />
      </section>
    </div>
  );
}
