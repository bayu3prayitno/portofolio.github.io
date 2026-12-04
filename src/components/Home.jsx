import { useState } from "react";
import { education, personalData, socialLinks } from "../data/portfolioData";
import { useLanguage } from "../contexts/LanguageContext";
import { usePortfolioApi } from "../utils/usePortfolioApi";
import Projects from "./Projects";
import ContactDialog from "./home/ContactDialog";
import HangingPass from "./home/HangingPass";
import LocationTile from "./home/LocationTile";
import SocialHive from "./home/SocialHive";
import ToolsTile from "./home/ToolsTile";
import WorkList from "./home/WorkList";
import "./home/home.css";

const firstName = personalData.name.split(" ")[0];
const username = socialLinks.github.split("/").pop();

export default function Home() {
  const { t, language, toggleLanguage } = useLanguage();
  const [contactOpen, setContactOpen] = useState(false);
  const profile = usePortfolioApi("profile");
  const social = { ...socialLinks, ...profile?.social_links };
  const [lead, ...rest] = t.hero.description.split(/\.\s+/);

  const bento = (
    <div className="bento">
      <div className="bento-column">
        <section id="home" className="tile tile-intro">
          <div className="flex items-center justify-between gap-3">
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="metadata-text rounded text-sm text-neutral-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
              @{username}
            </a>
            <button type="button" onClick={toggleLanguage} aria-label={t.home.switchLanguage} className="metadata-text -mr-2 inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs text-neutral-500 transition-colors hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
              {["id", "en"].map((code) => (
                <span key={code} className={code === language ? "text-white" : undefined}>{code.toUpperCase()}</span>
              ))}
            </button>
          </div>

          <h1 className="intro-title display-title">
            {t.home.hello}
            <br />
            {t.home.intro} {firstName}
          </h1>

          <div className="mt-auto pt-10">
            <p className="text-sm leading-relaxed text-neutral-400">
              <strong className="font-medium text-white">{lead}.</strong> {rest.join(". ")}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-1 gap-y-1.5 sm:gap-x-1.5">
              {t.hero.roles.map((role) => (
                <li key={role} className="metadata-text rounded-full border border-white/10 px-2 py-1 text-xs text-neutral-300 sm:px-2.5">{role}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="tile tile-location">
          <LocationTile />
        </section>

        <section id="contact" className="tile tile-actions">
          <button type="button" onClick={() => setContactOpen(true)} className="pill pill-light flex-1">{t.about.contactMe}</button>
          {t.projects.items.length > 0 && (
            <a href="#projects" className="pill pill-dark flex-1 max-md:order-1 max-md:basis-full">{t.nav.projects}</a>
          )}
          {profile?.resume && (
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label={t.hero.cvBtn} className="pill pill-dark">CV</a>
          )}
        </section>
      </div>

      <section className="tile tile-pass">
        <HangingPass gpa={profile?.gpa ?? education[0].gpa} />
      </section>

      <div className="bento-column">
        <section aria-label={t.home.social} className="tile tile-social">
          <SocialHive social={social} />
        </section>

        <section id="activities" aria-labelledby="training-heading" className="tile tile-work">
          <WorkList />
        </section>
      </div>

      {contactOpen && <ContactDialog social={social} onClose={() => setContactOpen(false)} />}
    </div>
  );

  return (
    <div className="bento-page">
      {bento}
      <ToolsTile />
      <Projects />
    </div>
  );
}
