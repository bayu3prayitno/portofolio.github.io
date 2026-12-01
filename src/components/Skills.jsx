import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { CyberHeader } from "./CyberText";
import { techStackList } from "../data/portfolioData";
import { TechIcons } from "./TechIcons";

const skillsApiUrl = (lang) => `https://triprayitno.freehosting.dev/api/${lang}/skills`;

const Skills = () => {
  const { t, language } = useLanguage();

  const [skills, setSkills] = useState(() =>
    techStackList.map((item) => ({
      name: typeof item === "object" ? item.name : item,
      iconKey: typeof item === "object" ? item.icon || item.name : item,
      iconUrl: null,
    }))
  );

  useEffect(() => {
    let cancelled = false;

    fetch(skillsApiUrl(language))
      .then((res) => res.json())
      .then((json) => {
        if (cancelled || !Array.isArray(json?.data) || json.data.length === 0) return;
        setSkills(
          json.data.map((item) => ({
            name: item.name,
            iconKey: item.name,
            iconUrl: item.icon || null,
          }))
        );
      })
      .catch((err) => {
        console.error("Failed to load skills from API:", err);
      });

    return () => {
      cancelled = true;
    };
  }, [language]);

  return (
    <section 
      id="skills" 
      className="relative py-24 bg-transparent text-white overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <CyberHeader
          titlePrefix={t.skills.title}
          subtitle={t.skills.subtitle}
          triggerKey={t.skills.title}
        />

        {/* 5-Column Grid Layout matching the reference */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ staggerChildren: 0.05 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4"
        >
          {skills.map((item, index) => {
            const Icon = TechIcons[item.iconKey] || TechIcons.React;

            return (
              <motion.div
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative rounded-2xl bg-[#0b0e0c]/80 hover:bg-[#111713]/90 border border-white/10 hover:border-emerald-500/40 p-4 sm:p-5 flex flex-col items-center justify-center gap-3 transition-all duration-300 shadow-md hover:shadow-[0_10px_25px_rgba(0,0,0,0.8)] hover:shadow-emerald-500/10 cursor-pointer overflow-hidden backdrop-blur-md"
              >
                {/* Subtle Hover Glow Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Tech Icon */}
                <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {item.iconUrl ? (
                    <img
                      src={item.iconUrl}
                      alt={item.name}
                      className="w-10 h-10 object-contain"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = "none";
                      }}
                    />
                  ) : (
                    <Icon />
                  )}
                </div>

                {/* Label */}
                <span className="text-xs sm:text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-200 text-center tracking-tight truncate w-full">
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;

