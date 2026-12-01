import React from 'react';
import { Award, School, BookOpen, Layers, Terminal, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { educationList } from '../data/portfolioData';
import { useLanguage } from '../contexts/LanguageContext';

const Education = () => {
  const { t } = useLanguage();
  const primaryEdu = educationList[0];
  const secondaryEdu = educationList[1];

  return (
    <section 
      id="education" 
      className="relative py-28 bg-transparent text-white overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400 metadata-text text-xs uppercase mb-2">
            <Terminal size={12} />
            <span>{t?.education?.milestone || "Academic Milestones"}</span>
          </div>
          <h2 className="heading-text text-3xl sm:text-4xl lg:text-5xl text-white">
            {t?.education?.titlePrefix || "Educational"}{" "}
            <span className="text-[#4ade80]">{t?.education?.titleHighlight || "Journey"}</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            {t?.education?.subtitle || "Fondasi akademik dan pembentukan keahlian rekayasa teknologi komputasi."}
          </p>
        </motion.div>

        {/* Dynamic Dual Credential Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* ================= CARD 1: POLINES (LARGER / PRIMARY CARD) ================= */}
          {primaryEdu && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 relative rounded-[28px] bg-gradient-to-br from-[#0c1410] via-[#080d0a] to-[#040605] border border-white/15 hover:border-emerald-500/50 p-6 sm:p-9 flex flex-col justify-between transition-all duration-500 shadow-[0_15px_40px_rgba(0,0,0,0.85)] hover:shadow-[0_0_35px_rgba(74,222,128,0.15)] group overflow-hidden"
            >
              {/* Background Circuit Grid Texture */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity" />
              <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                
                {/* Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 metadata-text text-[11px] text-emerald-400 uppercase">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{primaryEdu.level}</span>
                  </div>
                  <div className="metadata-text text-[11px] text-gray-500">
                    {primaryEdu.period}
                  </div>
                </div>

                {/* Institution & Degree */}
                <div className="space-y-1.5">
                  <p className="metadata-text text-xs uppercase text-gray-400 flex items-center gap-1.5">
                    <School size={14} className="text-emerald-400" />
                    <span>{primaryEdu.institution}</span>
                  </p>
                  <h3 className="heading-text text-2xl sm:text-3xl text-white leading-snug">
                    {primaryEdu.degree}
                  </h3>
                </div>

                {/* GPA & Honor Highlight Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-emerald-500/25 flex flex-wrap items-center justify-between gap-4 backdrop-blur-sm">
                  <div>
                    <span className="metadata-text text-[10px] uppercase text-gray-400 block">
                      {t?.education?.scoreLabel || "Cumulative GPA Score"}
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="metadata-text text-3xl sm:text-4xl text-[#4ade80]">
                        {primaryEdu.gpa}
                      </span>
                      <span className="metadata-text text-sm text-gray-500">/ {primaryEdu.maxGpa}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 metadata-text text-emerald-300 text-xs">
                    <Award size={15} className="text-emerald-400" />
                    <span>{primaryEdu.honors}</span>
                  </div>
                </div>

                {/* Capstone / Focus Overview */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  <span className="text-gray-500 block metadata-text text-[11px] uppercase mb-1">
                    {t?.education?.focusLabel || "Focus & Applied Engineering:"}
                  </span>
                  {primaryEdu.thesis}
                </p>
              </div>

              {/* Core Domain Badges */}
              {primaryEdu.domains && (
                <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {primaryEdu.domains.map((domain, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 metadata-text text-gray-300 text-xs group-hover:border-emerald-500/30 transition-colors"
                      >
                        #{domain}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}


          {/* ================= CARD 2: SMK NEGERI 1 BATANG (FOUNDATIONAL CARD) ================= */}
          {secondaryEdu && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 relative rounded-[28px] bg-gradient-to-br from-[#0c1014] via-[#080a0d] to-[#040507] border border-white/15 hover:border-blue-400/50 p-6 sm:p-9 flex flex-col justify-between transition-all duration-500 shadow-[0_15px_40px_rgba(0,0,0,0.85)] hover:shadow-[0_0_35px_rgba(56,189,248,0.15)] group overflow-hidden"
            >
              {/* Background Circuit Grid Texture */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                
                {/* Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 metadata-text text-[11px] text-blue-400 uppercase">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    <span>{secondaryEdu.level}</span>
                  </div>
                  <div className="metadata-text text-[11px] text-gray-500">
                    {secondaryEdu.period}
                  </div>
                </div>

                {/* Institution & Degree */}
                <div className="space-y-1.5">
                  <p className="metadata-text text-xs uppercase text-gray-400 flex items-center gap-1.5">
                    <BookOpen size={14} className="text-blue-400" />
                    <span>{secondaryEdu.institution}</span>
                  </p>
                  <h3 className="heading-text text-xl sm:text-2xl text-white leading-snug">
                    {secondaryEdu.degree}
                  </h3>
                </div>

                {/* Foundation Note Box */}
                <div className="p-4 rounded-2xl bg-black/40 border border-blue-500/20 space-y-1 backdrop-blur-sm">
                  <span className="metadata-text text-[10px] uppercase text-blue-400 block">
                    {t?.education?.foundationTrack || "Core Foundation Track"}
                  </span>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {secondaryEdu.thesis}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {t?.education?.foundationDesc || "Membangun pemahaman mendalam tentang arsitektur jaringan komputer, routing protokol, dan perakitan sistem perangkat keras."}
                </p>
              </div>

              {/* Core Domain Badges */}
              {secondaryEdu.domains && (
                <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {secondaryEdu.domains.map((domain, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 metadata-text text-gray-300 text-xs group-hover:border-blue-400/30 transition-colors"
                      >
                        #{domain}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
};

export default Education;
