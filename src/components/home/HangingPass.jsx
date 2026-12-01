/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { motion, useAnimationControls, useMotionTemplate, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import { personalData } from "../../data/portfolioData";
import { getAssetPath } from "../../utils/assetHelper";

const REST = { x: 5, y: -17 };
const EDGE_LAYERS = [-5, -3, -1, 1, 3, 5];
const shortName = personalData.name.split(" ").slice(0, 2).join(" ");

export default function HangingPass({ gpa }) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const swing = useAnimationControls();
  const [flipped, setFlipped] = useState(false);

  const rotateX = useSpring(REST.x, { stiffness: 90, damping: 14 });
  const tiltY = useSpring(REST.y, { stiffness: 90, damping: 14 });
  const turn = useSpring(0, { stiffness: 70, damping: 13 });
  const rotateY = useTransform([tiltY, turn], ([tilt, flip]) => tilt + flip);
  const sheen = useTransform(tiltY, [-30, 30], [0, 100]);
  const backgroundPosition = useMotionTemplate`${sheen}% 50%`;

  useEffect(() => {
    let cancelled = false;

    const enter = async () => {
      if (reducedMotion) {
        swing.set({ y: 0, rotate: 0 });
        return;
      }

      // Drop in with decaying swings, then settle into a slow idle sway.
      await swing.start({
        y: 0,
        rotate: [-16, 12, -8, 5, -2.5, 1.2],
        transition: {
          y: { type: "spring", stiffness: 70, damping: 13 },
          rotate: { duration: 3.6, ease: "easeInOut" },
        },
      });
      if (!cancelled) {
        swing.start({ rotate: [1.2, -1.2, 1.2], transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } });
      }
    };

    enter();
    return () => {
      cancelled = true;
    };
  }, [reducedMotion, swing]);

  const followPointer = (event) => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 56);
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -28);
  };

  const rest = () => {
    rotateX.set(REST.x);
    tiltY.set(REST.y);
  };

  const toggle = () => {
    const angle = flipped ? 0 : 180;
    setFlipped(!flipped);
    if (reducedMotion) turn.jump(angle);
    else turn.set(angle);
  };

  const details = [
    [t.hero.cardBackName, personalData.name],
    [t.hero.cardBackGraduation, t.hero.cardBackGraduationValue],
    [t.hero.cardBackInstitution, t.hero.cardBackInstitutionValue],
    [t.home.gpa, `${gpa} / 4.00`],
    ["Email", personalData.email],
  ];

  return (
    <div className="pass-scene" onPointerMove={followPointer} onPointerLeave={rest}>
      <motion.div className="pass-swing" initial={{ y: "-110%", rotate: -16 }} animate={swing}>
        <span className="pass-strap" />
        <svg aria-hidden="true" viewBox="0 0 44 78" className="pass-clasp">
          <defs>
            <linearGradient id="passMetal" x1="0" x2="1">
              <stop offset="0" stopColor="#3f4547" />
              <stop offset="0.32" stopColor="#e9eeee" />
              <stop offset="0.55" stopColor="#8b9395" />
              <stop offset="1" stopColor="#2b3032" />
            </linearGradient>
          </defs>
          <rect x="4" y="2" width="36" height="9" rx="4.5" fill="none" stroke="url(#passMetal)" strokeWidth="3.5" />
          <rect x="17" y="11" width="10" height="13" rx="3" fill="url(#passMetal)" />
          <path d="M22 25c9 0 14 7 14 17v12c0 11-5 18-14 18S9 65 9 56" fill="none" stroke="url(#passMetal)" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M22 25c-8 0-12 6-12 13v10" fill="none" stroke="url(#passMetal)" strokeWidth="4.5" strokeLinecap="round" />
        </svg>

        <motion.button
          type="button"
          className="pass-body"
          style={{ rotateX, rotateY }}
          onClick={toggle}
          aria-pressed={flipped}
          aria-label={`${t.home.pass}. ${t.home.flipHint}`}
        >
          {EDGE_LAYERS.map((z) => (
            <span key={z} className="pass-edge" style={{ transform: `translateZ(${z}px)` }} />
          ))}

          <span className="pass-face" style={{ transform: "translateZ(6px)" }}>
            <span className="pass-slot" />
            <span className="pass-card">
              <img src={getAssetPath(personalData.image)} alt={personalData.name} draggable={false} className="pass-photo" />
              <span className="pass-name display-title">{shortName}</span>
              <span className="pass-caption">
                <strong className="heading-text">{t.hero.title}</strong>
                <span className="metadata-text">{t.hero.cardRole}</span>
              </span>
            </span>
            <motion.span className="pass-sheen" style={{ backgroundPosition }} />
          </span>

          <span className="pass-face" style={{ transform: "rotateY(180deg) translateZ(6px)" }}>
            <span className="pass-slot" />
            <span className="pass-card pass-back">
              {details.map(([label, value]) => (
                <span key={label}>
                  <span className="pass-back-label metadata-text">{label}</span>
                  <span className="pass-back-value metadata-text">{value}</span>
                </span>
              ))}
            </span>
          </span>
        </motion.button>
      </motion.div>

      <div className="pass-label">
        <h2 className="heading-text text-sm text-white">{t.home.pass}</h2>
        <p className="mt-0.5 text-xs leading-relaxed text-neutral-300/80">{t.home.flipHint}</p>
      </div>
    </div>
  );
}
