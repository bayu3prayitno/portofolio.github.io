import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ImageOff, Pause, Play } from "lucide-react";

const positions = [
  { x: "-36%", y: "-41%", scale: 0.56, rotate: -12, opacity: 0.48, zIndex: 1 },
  { x: "0%", y: "0%", scale: 1, rotate: 0, opacity: 1, zIndex: 2 },
  { x: "36%", y: "41%", scale: 0.56, rotate: 12, opacity: 0.48, zIndex: 1 },
];

const hiddenPosition = (direction) => ({
  x: direction > 0 ? "85%" : "-85%",
  y: direction > 0 ? "48%" : "-48%",
  scale: 0.36,
  opacity: 0,
});

const controlClass = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-[#0b1612] text-white transition hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400";

/* eslint-disable react/prop-types */
export default function ProjectCarousel({ slides, labels }) {
  const [selection, setSelection] = useState({ cursor: 0, direction: 1 });
  const [failedImages, setFailedImages] = useState([]);
  const reducedMotion = useReducedMotion();
  const [autoplayPreference, setAutoplayPreference] = useState(null);
  const [hovered, setHovered] = useState(false);
  const autoplay = autoplayPreference ?? !reducedMotion;
  const { cursor, direction } = selection;
  const count = slides.length;
  const wrap = (value) => ((value % count) + count) % count;
  const index = wrap(cursor);
  const current = slides[index];

  const move = (step) => {
    if (count > 1) setSelection((previous) => ({ cursor: previous.cursor + step, direction: step }));
  };

  useEffect(() => {
    if (count < 2 || !autoplay || hovered) return;

    const timer = window.setTimeout(() => {
      setSelection((previous) => ({ cursor: previous.cursor + 1, direction: 1 }));
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [autoplay, count, cursor, hovered]);

  const visible = [{ slide: current, position: 1 }];
  if (count > 1 && (count > 2 || direction < 0)) {
    visible.unshift({ slide: slides[wrap(index - 1)], position: 0 });
  }
  if (count > 1 && (count > 2 || direction > 0)) {
    visible.push({ slide: slides[wrap(index + 1)], position: 2 });
  }

  return (
    <section
      aria-label={labels.preview}
      className="relative min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (!event.target.closest("[data-playback]") && !event.currentTarget.contains(event.relatedTarget)) setAutoplayPreference(false);
      }}
    >
      <motion.div
        className="relative isolate grid aspect-[5/4] touch-pan-y place-items-center overflow-hidden sm:aspect-[5/3] lg:aspect-[4/3]"
        onPanEnd={(_, { offset }) => {
          if (Math.abs(offset.x) > 50 && Math.abs(offset.x) > Math.abs(offset.y)) {
            move(offset.x < 0 ? 1 : -1);
          }
        }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(52,211,153,0.2),_transparent_68%)]" />
        <AnimatePresence initial={false} custom={direction}>
          {visible.map(({ slide, position }) => (
            <motion.figure
              key={cursor + position - 1}
              aria-hidden={position !== 1}
              initial={hiddenPosition(direction)}
              animate={positions[position]}
              exit="leaving"
              variants={{ leaving: (step) => hiddenPosition(-step) }}
              transition={{ duration: reducedMotion ? 0 : 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute h-[78%] w-[90%]"
            >
              {failedImages.includes(slide.image) ? (
                <div className="grid h-full place-content-center justify-items-center gap-2 p-4 text-center text-sm text-gray-300">
                  <ImageOff size={20} aria-hidden="true" />
                  {labels.previewUnavailable}
                </div>
              ) : (
                <img
                  alt={slide.title}
                  draggable={false}
                  decoding="async"
                  // eslint-disable-next-line react/no-unknown-property -- React 18 needs the lowercase attribute.
                  fetchpriority={position === 1 ? "high" : "low"}
                  src={slide.image}
                  className="h-full w-full select-none object-contain [@media(pointer:fine)]:pointer-events-auto"
                  onError={() => setFailedImages((images) => [...images, slide.image])}
                />
              )}
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      {count > 1 && (
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button type="button" onClick={() => move(-1)} aria-label={labels.previous} className={controlClass}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <div className="min-w-0 text-center" aria-live={autoplay && !hovered ? "off" : "polite"}>
            <p className="heading-text truncate text-sm font-medium text-gray-200">{current.title}</p>
            <p className="metadata-text mt-1 text-xs tabular-nums text-gray-400">{index + 1} / {count}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              data-playback
              onClick={() => setAutoplayPreference(!autoplay)}
              aria-label={autoplay ? labels.pause : labels.play}
              className={controlClass}
            >
              {autoplay ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => move(1)} aria-label={labels.next} className={controlClass}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
