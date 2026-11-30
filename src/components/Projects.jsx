import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { CyberHeader } from "./CyberText";
import { useProjects } from "../utils/useProjects";
import { getAssetPath } from "../utils/assetHelper";

import { projectSlug } from "../utils/projectRoute";

const Projects = () => {
  const { t } = useLanguage();
  const { remoteProjects, localProjects } = useProjects();
  const displayProjects = remoteProjects.length ? remoteProjects : localProjects;

  return (
    <section 
      id="projects" 
      className="relative py-24 bg-transparent text-white overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <CyberHeader
          titlePrefix={t.projects.titlePrefix}
          titleHighlight={t.projects.titleHighlight}
          subtitle={t.projects.subtitle}
          triggerKey={`${t.projects.titlePrefix}-${t.projects.titleHighlight}`}
        />

        {/* 4-Column Grid Layout matching the reference */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ staggerChildren: 0.06 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {displayProjects.map((project, index) => (
            <motion.a
              key={project.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ y: -4, scale: 1.02 }}
              href={`${import.meta.env.BASE_URL}projects/${encodeURIComponent(projectSlug(project.title))}`}
              className="group relative rounded-[22px] bg-[#0c100e] hover:bg-[#0c100e] border border-white/10 hover:border-emerald-500/70 p-2.5 flex flex-col justify-between transition-all duration-300 shadow-md hover:shadow-[0_12px_28px_rgba(0,0,0,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400 overflow-hidden"
            >
              {/* Project Image Window */}
              <div className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-black/90 mb-2">
                <img
                  src={getAssetPath(project.image)}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80";
                  }}
                />
              </div>

              {/* Bottom Project Details Bar (Deep calm forest-emerald tone on hover) */}
              <div className="relative z-10 px-3 py-2 rounded-[14px] transition-all duration-300 group-hover:bg-[#113821] flex flex-col justify-center space-y-1">
                {/* Row 1: Title & Category */}
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-xs sm:text-sm text-white tracking-tight truncate">
                    {project.title}
                  </h3>
                  <span className="text-[10px] sm:text-[11px] font-medium text-gray-400 group-hover:text-emerald-300 whitespace-nowrap flex-shrink-0">
                    {project.category || "Web Application"}
                  </span>
                </div>

                {/* Row 2: Technologies */}
                <div className="text-[9px] sm:text-[10px] text-gray-500 group-hover:text-gray-300 font-mono tracking-tight truncate">
                  {project.techText || (project.technologies ? project.technologies.join(', ') : 'HTML, CSS, JS')}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

      </div>

    </section>
  );
};

export default Projects;
