import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { projects } from "../data/portfolioData";

export function useProjects() {
  const { t, language } = useLanguage();
  const localProjects = projects.map((project, index) => ({
    ...project,
    ...(t.projects.items?.find((item) => item.id === project.id) ?? t.projects.items?.[index]),
  }));

  return { localProjects, ...useRemoteProjects(language) };
}

export function useRemoteProjects(language, enabled = true) {
  const [response, setResponse] = useState(null);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();

    fetch(`https://triprayitno.freehosting.dev/api/${language}/projects`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (controller.signal.aborted) return;
        const items = Array.isArray(json?.data) ? json.data : [];
        const remoteProjects = items.filter((item) => item?.id != null).map((item) => {
          const technologies = Array.isArray(item.tech_stack)
            ? item.tech_stack
            : typeof item.tech_stack === "string"
              ? item.tech_stack.split(",").map((tech) => tech.trim()).filter(Boolean)
              : [];

          return {
            id: item.id,
            title: item.title,
            category: Array.isArray(item.category) ? item.category.join(", ") : item.category,
            description: item.description,
            techText: technologies.join(", "),
            technologies,
            image: item.image,
            gallery: Array.isArray(item.gallery) ? item.gallery : [],
            github: item.github,
            liveDemo: item.live_demo,
          };
        });

        setResponse({ language, projects: remoteProjects });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResponse({ language, projects: [] });
      });

    return () => controller.abort();
  }, [enabled, language]);

  const currentResponse = enabled && response?.language === language ? response : null;

  return {
    remoteProjects: currentResponse?.projects ?? [],
    loading: enabled && currentResponse === null,
  };
}
