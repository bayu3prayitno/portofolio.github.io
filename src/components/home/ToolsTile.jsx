import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import { brandIcons, genericIcons } from "./toolIcons";

// Key width in half units, like the wider keys of a real keyboard.
// The list in db.json adds up to 32 of them, so every breakpoint (32, 16, or 8 per row) fills its rows.
const keyWidth = ({ length }) => (length > 16 ? 4 : length > 10 ? 3 : 2);

function createKeyClick(context) {
  const sample = context.createBuffer(1, Math.ceil(context.sampleRate * 0.07), context.sampleRate);
  const samples = sample.getChannelData(0);

  for (let index = 0; index < samples.length; index++) {
    const time = index / context.sampleRate;
    const noise = Math.random() * 2 - 1;
    const impact = Math.sin(2 * Math.PI * 680 * time) * Math.exp(-160 * time);
    const click = noise * Math.exp(-370 * time);
    // A quieter second transient mimics the switch spring returning.
    const releaseTime = time - 0.024;
    const release = releaseTime >= 0 ? noise * Math.exp(-300 * releaseTime) : 0;
    samples[index] = 0.12 * impact + 0.24 * click + 0.08 * release;
  }

  return sample;
}

/* eslint-disable react/prop-types */
function Key({ tool, index, onHover }) {
  const brand = brandIcons[tool.icon];
  const generic = genericIcons[tool.icon];

  return (
    <li
      className="key"
      onPointerEnter={onHover}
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
  const keySound = useRef(null);
  const inView = useInView(board, { once: true, amount: 0.4 });

  useEffect(() => {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!tools.length || !AudioContext) return;

    function unlockAudio(event) {
      if (!event.isTrusted) return;

      if (!keySound.current) {
        const context = new AudioContext();
        keySound.current = { context, sample: createKeyClick(context) };
      }

      const { context } = keySound.current;
      if (context.state !== "running") context.resume().catch(() => {});
    }

    // Hover alone does not unlock audio in browsers that block autoplay.
    window.addEventListener("click", unlockAudio, true);
    window.addEventListener("keydown", unlockAudio, true);
    return () => {
      window.removeEventListener("click", unlockAudio, true);
      window.removeEventListener("keydown", unlockAudio, true);
      keySound.current?.context.close().catch(() => {});
      keySound.current = null;
    };
  }, [tools.length]);

  function playKeySound(event) {
    const sound = keySound.current;
    if (event.pointerType === "touch" || sound?.context.state !== "running") return;

    const { context, sample } = sound;
    const source = context.createBufferSource();
    source.buffer = sample;
    source.connect(context.destination);
    source.start();
  }

  if (!tools.length) return null;

  return (
    <div className="bento-tools">
      <section id="skills" aria-labelledby="skills-heading" className="tile tile-tools px-3 py-5 sm:px-7 sm:py-7">
        <h2 id="skills-heading" className="display-title text-center text-3xl sm:text-4xl">{title}</h2>
        <ul ref={board} className="keyboard" data-in-view={inView}>
          {tools.map((tool, index) => <Key key={tool.name} tool={tool} index={index} onHover={playKeySound} />)}
        </ul>
      </section>
    </div>
  );
}
