import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAssetPath } from "../../utils/assetHelper";
import { projectSlug } from "../../utils/projectRoute";
import "./project-book.css";

// Pages that stay visible behind the open spread, per side.
const STACK = 6;
// How far each page of the open spread leans towards the viewer.
const OPEN_ANGLE = 22;
const ANGLE_STEP = 5;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrap = (value, count) => ((value % count) + count) % count;

/*
 * Every sheet is hinged on the spine. `offset` is its place relative to the reader:
 * 0 is the right page of the open spread, -1 the left page, and the values in between
 * are a page mid-turn. Anything further out sits in the stack on that side.
 */
function getPose(offset) {
  if (offset > -1 && offset < 0) {
    return { depth: 0, turn: -offset, x: 0, z: 0, angle: -OPEN_ANGLE + offset * (180 - 2 * OPEN_ANGLE) };
  }
  const onRight = offset >= 0;
  const distance = onRight ? offset : -1 - offset;
  // Stay on the spine until the turning page covers it, so no gap opens in the middle.
  const depth = distance < 1 ? Math.max(0, 2 * distance - 1) : distance;
  const lean = -OPEN_ANGLE + ANGLE_STEP * depth;
  const spread = 0.24 * depth - 0.008 * depth * depth;
  return {
    depth,
    turn: 0,
    x: onRight ? spread : -spread,
    z: -0.042 * depth,
    angle: onRight ? lean : -180 - lean,
  };
}

const projectHref = (project) =>
  `${import.meta.env.BASE_URL}projects/${encodeURIComponent(project.slug ?? projectSlug(project.title))}`;

/* eslint-disable react/prop-types */
function Face({ side, project, opacity, shade }) {
  return (
    <motion.div className={`book-face book-face-${side}`} style={{ opacity }}>
      {project.image && <img src={getAssetPath(project.image)} alt="" draggable={false} decoding="async" />}
      <motion.span className="book-shade" style={{ opacity: shade }} />
    </motion.div>
  );
}

function Sheet({ index, progress, front, back }) {
  const transform = useTransform(progress, (value) => {
    const { x, z, angle } = getPose(index - value);
    return `translate3d(calc(var(--page) * var(--fan) * ${x.toFixed(4)}), 0, calc(var(--page) * ${z.toFixed(4)})) rotateY(${angle.toFixed(3)}deg)`;
  });
  // Applied to the faces: opacity on the sheet itself would flatten its 3D children.
  const opacity = useTransform(progress, (value) => clamp(STACK + 1 - getPose(index - value).depth, 0, 1));
  const shade = useTransform(progress, (value) => {
    const { depth, turn } = getPose(index - value);
    return turn ? Math.sin(turn * Math.PI) * 0.4 : clamp(depth * 0.07, 0, 0.5);
  });

  return (
    <motion.div className="book-sheet" style={{ transform }}>
      <Face side="front" project={front} opacity={opacity} shade={shade} />
      <Face side="back" project={back} opacity={opacity} shade={shade} />
    </motion.div>
  );
}

const controlClass = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400";

export default function ProjectBook({ items, labels }) {
  const count = items.length;
  const canTurn = count > 1;
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const target = useRef(0);
  const spread = useRef(null);
  const drag = useRef({ start: null, distance: 0 });
  const [cursor, setCursor] = useState(0);

  useMotionValueEvent(progress, "change", (value) => setCursor(Math.round(value)));

  const goTo = (next) => {
    target.current = next;
    animate(progress, next, reducedMotion
      ? { duration: 0 }
      : { type: "spring", stiffness: 60, damping: 16, restDelta: 0.0005 });
  };
  const move = (step) => {
    if (canTurn) goTo(target.current + step);
  };

  // One page turn per 80% of the spread's width.
  const turnDistance = () => spread.current.offsetWidth * 0.8;
  // framer-motion defers onPanStart by a frame, so the first onPan sets the starting point instead.
  const onPan = (_, { offset }) => {
    if (drag.current.start === null) {
      progress.stop();
      drag.current.start = progress.get();
    }
    drag.current.distance = Math.max(drag.current.distance, Math.abs(offset.x));
    progress.set(clamp(drag.current.start - offset.x / turnDistance(), target.current - 1, target.current + 1));
  };
  const onPanEnd = (_, { offset, velocity }) => {
    const origin = target.current;
    const landing = Math.round(progress.get() - (velocity.x * 0.15) / turnDistance());
    const swiped = Math.abs(offset.x) > 40 && Math.abs(offset.x) > Math.abs(offset.y);
    goTo(landing === origin && swiped ? origin - Math.sign(offset.x) : clamp(landing, origin - 1, origin + 1));
  };

  const active = wrap(cursor, count);
  const project = items[active];
  const at = (index) => items[wrap(index, count)];
  // With a single project only the two pages of the open spread exist.
  const sheets = canTurn
    ? Array.from({ length: 2 * (STACK + 2) }, (_, i) => cursor - STACK - 2 + i)
    : [-1, 0];

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-labelledby="projects-heading"
      className="book"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        else if (event.key === "ArrowRight") move(1);
        else return;
        event.preventDefault();
      }}
    >
      <motion.div
        className="book-stage"
        onPointerDown={() => { drag.current = { start: null, distance: 0 }; }}
        onClickCapture={(event) => {
          // Only swallow the click that ends a drag; keyboard activation has no click count.
          if (drag.current.distance <= 8 || event.detail === 0) return;
          event.preventDefault();
          event.stopPropagation();
        }}
        {...(canTurn && { onPan, onPanEnd })}
      >
        <div className="book-scene">
          <div className="book-floor" />
          <div className="book-pages" aria-hidden="true">
            {sheets.map((index) => (
              <Sheet key={index} index={index} progress={progress} front={at(index)} back={at(index + 1)} />
            ))}
          </div>
          {canTurn && (
            <>
              <button type="button" tabIndex={-1} aria-hidden="true" className="book-edge left-0" onClick={() => move(-1)} />
              <button type="button" tabIndex={-1} aria-hidden="true" className="book-edge right-0" onClick={() => move(1)} />
            </>
          )}
          <a ref={spread} href={projectHref(project)} aria-label={project.title} draggable={false} className="book-hit" />
        </div>
      </motion.div>

      <div aria-live="polite" className="sr-only">
        {project.title}, {active + 1} / {count}
      </div>

      {/* Small screens swipe instead; the buttons stay reachable for keyboards and screen readers. */}
      {canTurn && (
        <div className="flex justify-center gap-3 max-lg:[&:not(:has(:focus-visible))]:sr-only">
          <button type="button" onClick={() => move(-1)} aria-label={labels.previous} className={controlClass}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label={labels.next} className={controlClass}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
