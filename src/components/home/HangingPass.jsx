/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { motion, useAnimationControls, useMotionTemplate, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Fingerprint } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { personalData, socialLinks } from "../../data/portfolioData";
import { getAssetPath } from "../../utils/assetHelper";

const REST = { x: 5, y: -17 };
const INITIAL_SWAY = -6;
const EDGE_LAYERS = [-5, -3, -1, 1, 3, 5];
const shortName = personalData.name.split(" ").slice(0, 2).join(" ");
const githubHandle = new URL(socialLinks.github).pathname.split("/").filter(Boolean)[0];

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
        swing.set({ rotateZ: 0 });
        return;
      }

      // Let the card settle around its pin before starting the idle sway.
      await swing.start({
        rotateZ: [INITIAL_SWAY, 4, -2.5, 1.8, -1.3, 1.2],
        transition: { duration: 3.6, ease: "easeInOut" },
      });
      if (!cancelled) {
        swing.start({ rotateZ: [1.2, -1.2, 1.2], transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } });
      }
    };

    enter();
    return () => {
      cancelled = true;
      swing.stop();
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
    [t.hero.cardBackGraduation, t.hero.cardBackGraduationValue],
    [t.home.gpa, `${gpa} / 4.00`],
    ["Email", personalData.email],
  ];

  return (
    <div className="pass-scene" onPointerMove={followPointer} onPointerLeave={rest}>
      <div className="pass-mount">
        <motion.button
          type="button"
          className="pass-body"
          initial={reducedMotion ? false : { rotateZ: INITIAL_SWAY }}
          animate={swing}
          style={{ rotateX, rotateY }}
          onClick={toggle}
          aria-pressed={flipped}
          aria-label={`${t.home.pass}. ${t.home.flipHint}`}
        >
          {EDGE_LAYERS.map((z) => (
            <span key={z} className="pass-edge" style={{ transform: `translateZ(${z}px)` }} />
          ))}

          <span className="pass-face" aria-hidden={flipped} style={{ transform: "translateZ(6px)" }}>
            <span className="pass-card pass-front">
              <img src={getAssetPath(personalData.profileCardImage || personalData.image)} alt={personalData.name} draggable={false} className="pass-photo" />
              <span className="pass-heading">
                <Fingerprint className="pass-mark" aria-hidden="true" />
                <span className="pass-heading-title heading-text">{t.home.pass}</span>
                <span className="pass-institution metadata-text">{t.hero.cardBackInstitutionValue}</span>
              </span>
              <span className="pass-caption">
                <span className="pass-name display-title">{shortName}</span>
                <span className="pass-role heading-text">{t.hero.title}</span>
                <span className="pass-degree metadata-text">{t.hero.cardRole}</span>
              </span>
            </span>
            <motion.span className="pass-sheen" style={{ backgroundPosition }} />
          </span>

          <span className="pass-face" aria-hidden={!flipped} style={{ transform: "rotateY(180deg) translateZ(6px)" }}>
            <span className="pass-card pass-back">
              <span className="pass-back-heading">
                <span className="pass-back-name display-title">{personalData.name}</span>
                <span className="pass-institution metadata-text">{t.hero.cardBackInstitutionValue}</span>
              </span>
              <span className="pass-connect">
                <img className="pass-qr" src={getAssetPath("/assets/profile/github-qr.png")} width={296} height={296} alt={t.home.passQrAlt} draggable={false} />
                <span className="pass-connect-title heading-text">{t.home.passConnect}</span>
                <span className="pass-handle metadata-text">@{githubHandle}</span>
              </span>
              <span className="pass-back-details">
                {details.map(([label, value]) => (
                  <span key={label}>
                    <span className="pass-back-label metadata-text">{label}</span>
                    <span className="pass-back-value metadata-text">{value}</span>
                  </span>
                ))}
              </span>
            </span>
          </span>
        </motion.button>
        <span className="pass-pin" aria-hidden="true" />
      </div>

      <div className="pass-label">
        <h2 className="heading-text text-sm text-white">{t.home.pass}</h2>
        <p className="mt-0.5 text-xs leading-relaxed text-neutral-300/80">{t.home.flipHint}</p>
      </div>
    </div>
  );
}
