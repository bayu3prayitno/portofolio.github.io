import { useEffect } from "react";
import { ArrowLeft, ExternalLink, Github, Globe } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useProjects, useRemoteProjects } from "../utils/useProjects";
import { getProjectRoute, projectSlug } from "../utils/projectRoute";
import { translations } from "../data/translations";
import { getAssetPath } from "../utils/assetHelper";
import ProjectCarousel from "./ProjectCarousel";

export default function ProjectDetail() {
  const { id, slug, source } = getProjectRoute();
  const { t, language, toggleLanguage } = useLanguage();
  const { localProjects, remoteProjects, loading } = useProjects();
  const otherLanguage = language === "id" ? "en" : "id";
  const matchesRoute = (project) => id != null
    ? String(project.id) === id
    : projectSlug(project.title) === slug;

  const remoteProject = remoteProjects.find(matchesRoute);
  const otherLocalProject = translations[otherLanguage].projects.items.find(matchesRoute);
  const localProject = localProjects.find(matchesRoute)
    ?? localProjects.find((project) => project.id === otherLocalProject?.id);
  const other = useRemoteProjects(otherLanguage, Boolean(slug) && !loading && !remoteProject && !localProject);
  const otherRemoteProject = other.remoteProjects.find(matchesRoute);
  const translatedRemoteProject = otherRemoteProject
    && (remoteProjects.find((project) => String(project.id) === String(otherRemoteProject.id)) ?? otherRemoteProject);
  const project = source === "local" ? localProject
    : source === "api" ? remoteProject
      : remoteProject ?? translatedRemoteProject ?? localProject;
  const pending = !project && source !== "local" && (loading || other.loading);
  const labels = t.projects.detail;

  const images = project ? [project.image, ...(project.gallery ?? [])]
    .filter((image) => typeof image === "string" && image.trim())
    .map((image) => getAssetPath(image.trim())) : [];
  const slides = [...new Set(images)].map((image) => ({ image, title: project.title }));
  const pageTitle = project?.title ?? (pending ? labels.loading : labels.missing);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${pageTitle} | ${previousTitle}`;
    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-8 sm:py-7">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0e211a] via-[#0b1714] to-[#080d0b] shadow-2xl shadow-black/40">
        <nav className="relative z-10 flex items-center justify-between gap-3 px-5 py-4 sm:px-9 lg:px-12">
          <a href={`${import.meta.env.BASE_URL}#projects`} className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-medium text-gray-200 transition hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
            <ArrowLeft size={18} className="shrink-0 text-emerald-400" aria-hidden="true" />
            {labels.back}
          </a>
          <button type="button" onClick={toggleLanguage} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 text-sm text-gray-200 transition hover:border-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
            <Globe size={16} className="text-emerald-400" aria-hidden="true" />
            <span lang={language === "id" ? "en" : "id"}>{language === "id" ? "English" : "Indonesia"}</span>
          </button>
        </nav>

        <article aria-busy={pending} className="px-5 pb-8 pt-4 sm:px-9 sm:pb-12 lg:px-12">
          <div className={slides.length ? "grid items-center gap-5 lg:min-h-[65vh] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.45fr)] lg:gap-8" : "max-w-3xl py-12"}>
            <header className="relative z-10 min-w-0 lg:py-10">
              {project?.category && <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">{project.category}</p>}
              <h1 className="break-words text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">{pageTitle}</h1>
              {project?.description && (
                <p className="mt-5 max-w-xl whitespace-pre-line break-words text-sm leading-7 text-gray-300 sm:text-base">{project.description}</p>
              )}

              {(project?.liveDemo || project?.github) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 text-sm font-semibold text-[#07120d] transition hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300">
                      {t.projects.livePreview}
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
                      <Github size={16} aria-hidden="true" />
                      {t.projects.sourceCode}
                    </a>
                  )}
                </div>
              )}
            </header>

            {slides.length > 0 && <ProjectCarousel key={JSON.stringify(slides.map((slide) => slide.image))} slides={slides} labels={labels} />}
          </div>

          {project?.technologies?.length > 0 && (
            <section className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 lg:mt-12">
              <h2 className="text-sm font-semibold text-white">{labels.technologies}</h2>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <li key={index} className="max-w-full break-words rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-200">{tech}</li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
