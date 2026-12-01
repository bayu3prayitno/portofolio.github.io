/* eslint-disable react/prop-types */
import { useState } from "react";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { activities as localActivities } from "../../data/portfolioData";
import { getAssetPath } from "../../utils/assetHelper";
import { usePortfolioApi } from "../../utils/usePortfolioApi";
import Dialog from "./Dialog";

const rowClass = "group flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400";
const trainingOrCertificate = /\b(?:pelatihan|training|kursus|courses?|workshops?|sertifikasi|sertifikat|certifications?|certificates?)\b/i;

const isCredential = ({ type, category, certificate }) =>
  certificate || trainingOrCertificate.test(`${type ?? ""} ${category ?? ""}`);

const titleKey = (title) => title.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const metaOf = (label, date) => [label, date].filter(Boolean).join(", ");
const formatDate = (date, language) => date
  ? new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date))
  : null;

function Row({ image, title, meta }) {
  return (
    <>
      <span className={`grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[10px] ${image ? "bg-white" : "bg-white/[0.07] text-neutral-400"}`}>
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
  const { t, language } = useLanguage();
  const [selectedId, setSelectedId] = useState(null);
  const apiActivities = usePortfolioApi("experiences");

  const apiCredentials = Array.isArray(apiActivities)
    ? apiActivities.filter(({ title }) => typeof title === "string" && title.trim()).map((item) => ({
        id: `api:${item.id}`,
        title: item.title,
        description: item.description,
        type: item.category,
        date: item.year,
        image: item.photo,
        certificate: item.certificate_link?.trim() || item.certificate_file?.trim(),
      })).filter(isCredential)
    : [];

  const localCredentials = t.activities.items
    .map((item) => ({ ...localActivities.find(({ id }) => id === item.id), ...item }))
    .filter(isCredential);
  const apiByTitle = new Map(apiCredentials.map((activity) => [titleKey(activity.title), activity]));
  const localTitles = new Set(localCredentials.map((activity) => titleKey(activity.title)));
  const credentials = [
    ...localCredentials.map((activity) => {
      const apiEntry = apiByTitle.get(titleKey(activity.title));
      return {
        ...activity,
        image: activity.image || apiEntry?.image,
        certificate: activity.certificate || apiEntry?.certificate,
      };
    }),
    ...apiCredentials.filter((activity) => !localTitles.has(titleKey(activity.title))),
  ];
  const selected = credentials.find(({ id }) => id === selectedId);
  const expiry = formatDate(selected?.expiresOn, language);
  const duration = selected?.validityDuration ? ` (${selected.validityDuration})` : "";
  const certificateDate = formatDate(selected?.certificateDate, language) || (expiry && t.home.certificateDateNotListed);
  const facts = [
    [t.home.organizer, selected?.organizer],
    [t.home.certificateDate, certificateDate],
    [t.home.completionDate, formatDate(selected?.completedOn, language)],
    [t.home.validity, expiry && `${t.home.validThrough} ${expiry}${duration}`],
    [t.home.period, selected?.period],
    [t.home.certificateNumber, selected?.certificateNumber],
  ].filter(([, value]) => value);

  return (
    <>
      <h2 id="training-heading" className="tile-heading heading-text">{t.home.trainingAndCertifications}</h2>
      {credentials.length ? (
        <ul className="mt-1">
          {credentials.map((activity) => (
            <li key={activity.id}>
              <button type="button" onClick={() => setSelectedId(activity.id)} className={rowClass}>
                <Row image={activity.image} title={activity.title} meta={metaOf(activity.organizer || activity.type, activity.date)} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-2 pt-3 text-sm text-neutral-400">{t.home.emptyTrainingAndCertifications}</p>
      )}

      {selected && (
        <Dialog title={selected.title} closeLabel={t.home.close} onClose={() => setSelectedId(null)}>
          <p className="metadata-text text-xs text-neutral-400">{metaOf(selected.type, selected.date)}</p>
          {facts.length > 0 && (
            <dl className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] gap-3 py-2">
                  <dt className="heading-text text-neutral-400">{label}</dt>
                  <dd className="min-w-0 break-words text-neutral-200">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {selected.image && (
            <img src={getAssetPath(selected.image)} alt="" className="mt-3 max-h-56 w-full rounded-md border border-white/10 bg-white object-contain" />
          )}
          {selected.description && <p className="mt-3 text-neutral-300">{selected.description}</p>}
          {selected.certificate && (
            <a
              href={getAssetPath(selected.certificate)}
              target="_blank"
              rel="noopener noreferrer"
              className="heading-text mt-3 inline-flex min-h-9 items-center gap-2 rounded-sm text-emerald-300 underline decoration-emerald-300/[0.35] underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
            >
              {t.activities.viewDoc}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </Dialog>
      )}
    </>
  );
}
