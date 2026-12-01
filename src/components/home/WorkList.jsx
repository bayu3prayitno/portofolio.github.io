/* eslint-disable react/prop-types */
import { useState } from "react";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { activities as localActivities } from "../../data/portfolioData";
import { getAssetPath } from "../../utils/assetHelper";
import { projectSlug } from "../../utils/projectRoute";
import { usePortfolioApi } from "../../utils/usePortfolioApi";
import Dialog from "./Dialog";

const rowClass = "group flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400";

function Row({ image, title, meta }) {
  return (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white/[0.07] text-neutral-400">
        {image
          ? <img src={getAssetPath(image)} alt="" loading="lazy" className="h-full w-full object-cover" />
          : <FileText size={18} aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="heading-text block truncate text-sm text-white">{title}</span>
        <span className="metadata-text block truncate text-xs text-neutral-400">{meta}</span>
      </span>
      <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-neutral-600 transition-colors group-hover:text-white" />
    </>
  );
}

export default function WorkList() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(null);
  const apiActivities = usePortfolioApi("experiences");

  const activities = apiActivities?.length
    ? apiActivities.map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        type: item.category,
        date: item.year,
        image: item.photo,
        certificate: item.certificate_link || item.certificate_file || item.publication_link,
      }))
    : t.activities.items.map((item) => ({ ...localActivities.find(({ id }) => id === item.id), ...item }));

  const selected = activities.find(({ id }) => id === selectedId);
  const metaOf = ({ type, date }) => [type, date].filter(Boolean).join(", ");

  return (
    <>
      <h2 className="tile-heading heading-text">{t.home.latestProjects}</h2>
      <ul className="mt-1">
        {t.projects.items.map((project) => (
          <li key={project.id}>
            <a href={`${import.meta.env.BASE_URL}projects/${encodeURIComponent(project.slug ?? projectSlug(project.title))}`} className={rowClass}>
              <Row image={project.image} title={project.title} meta={project.category} />
            </a>
          </li>
        ))}
      </ul>

      <h2 className="tile-heading heading-text mt-4">{t.home.activities}</h2>
      <ul className="mt-1">
        {activities.map((activity) => (
          <li key={activity.id}>
            <button type="button" onClick={() => setSelectedId(activity.id)} className={rowClass}>
              <Row image={activity.image} title={activity.title} meta={metaOf(activity)} />
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <Dialog title={selected.title} closeLabel={t.home.close} onClose={() => setSelectedId(null)}>
          <p className="metadata-text text-sm text-emerald-300">{metaOf(selected)}</p>
          {selected.image && (
            <img src={getAssetPath(selected.image)} alt="" className="mt-4 max-h-80 w-full rounded-xl bg-white/5 object-contain" />
          )}
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">{selected.description}</p>
          {selected.certificate && (
            <a href={getAssetPath(selected.certificate)} target="_blank" rel="noopener noreferrer" className="pill pill-light mt-5 w-fit">
              {t.activities.viewDoc}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </Dialog>
      )}
    </>
  );
}
