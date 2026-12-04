import { useRef } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import { brandIcons, genericIcons } from "./toolIcons";

// Key width in half units, like the wider keys of a real keyboard.
// The list in db.json adds up to 32 of them, so every breakpoint (32, 16, or 8 per row) fills its rows.
const keyWidth = ({ length }) => (length > 16 ? 4 : length > 10 ? 3 : 2);

/* eslint-disable react/prop-types */
function Key({ tool, index }) {
  const brand = brandIcons[tool.icon];
  const generic = genericIcons[tool.icon];

  return (
    <li
      className="key"
      style={{ "--key-color": (brand ?? generic)?.color, "--key-index": index, gridColumn: `span ${keyWidth(tool.name)}` }}
    >
      <span className="key-cap">
        <span className="key-face">
          {brand && (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={brand.path} />
            </svg>
          )}
          {generic && <generic.Icon strokeWidth={1.75} aria-hidden="true" />}
          <span className="key-label">{tool.name}</span>
        </span>
      </span>
    </li>
  );
}

export default function ToolsTile() {
  const { t } = useLanguage();
  const { title, tools } = t.skills;
  const board = useRef(null);
  const inView = useInView(board, { once: true, amount: 0.4 });

  if (!tools.length) return null;

  return (
    <div className="bento-tools">
      <section id="skills" aria-labelledby="skills-heading" className="tile tile-tools px-3 py-5 sm:px-7 sm:py-7">
        <h2 id="skills-heading" className="display-title text-center text-3xl sm:text-4xl">{title}</h2>
        <ul ref={board} className="keyboard" data-in-view={inView}>
          {tools.map((tool, index) => <Key key={tool.name} tool={tool} index={index} />)}
        </ul>
      </section>
    </div>
  );
}
