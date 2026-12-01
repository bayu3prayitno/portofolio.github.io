/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Fingerprint } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { personalData, socialLinks } from "../../data/portfolioData";
import { getAssetPath } from "../../utils/assetHelper";

const REST = { x: 5, y: -17 };
const INITIAL_SWAY = -4;
const EDGE_LAYERS = [-5, -3, -1, 1, 3, 5];
const shortName = personalData.name.split(" ").slice(0, 2).join(" ");
const githubHandle = new URL(socialLinks.github).pathname.split("/").filter(Boolean)[0];

export default function HangingPass({ gpa }) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sceneRef = useRef(null);
  const inView = useInView(sceneRef, { once: true, amount: 0.2 });
  const [flipped, setFlipped] = useState(false);

  const idleSway = useMotionValue(reducedMotion ? 0 : INITIAL_SWAY);
  const pointerSway = useSpring(0, { stiffness: 65, damping: 13 });
  const rotateX = useSpring(REST.x, { stiffness: 90, damping: 14 });
  const tiltY = useSpring(REST.y, { stiffness: 90, damping: 14 });
  const turn = useSpring(0, { stiffness: 70, damping: 13 });
  const rotateY = useTransform([tiltY, turn], ([tilt, flip]) => tilt + flip);
  const swing = useTransform([idleSway, pointerSway, turn], ([idle, pointer, flip]) =>
    idle + pointer + Math.sin(flip * Math.PI / 180) * 2.6,
  );
  const sheen = useTransform(tiltY, [-30, 30], [0, 100]);
  const backgroundPosition = useMotionTemplate`${sheen}% 50%`;

  useEffect(() => {
    if (reducedMotion) {
      idleSway.set(0);
      return;
    }
    if (!inView) return;

    let active = true;
    let idleAnimation;
    const settleAnimation = animate(idleSway, [INITIAL_SWAY, -1.8, 4, -2.25, 1.65, -1.1, 1.2], {
      duration: 3.2,
      times: [0, 0.21, 0.33, 0.48, 0.63, 0.8, 1],
      ease: "easeInOut",
    });
    settleAnimation.then(() => {
      if (active) {
        idleAnimation = animate(idleSway, [1.2, -1.2, 1.2], { duration: 6, repeat: Infinity, ease: "easeInOut" });
      }
    });

    return () => {
      active = false;
      settleAnimation.stop();
      idleAnimation?.stop();
    };
  }, [idleSway, inView, reducedMotion]);

  const followPointer = (event) => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - box.left) / box.width - 0.5;
    tiltY.set(offsetX * 56);
    pointerSway.set(offsetX * 5);
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -28);
  };

  const rest = () => {
    rotateX.set(REST.x);
    tiltY.set(REST.y);
    pointerSway.set(0);
  };

  const toggle = () => {
    const angle = flipped ? 0 : 180;
    setFlipped(!flipped);
    if (reducedMotion) turn.jump(angle);
    else turn.set(angle);
  };

  const portfolioSubtitle = `Personal Portfolio • ${new Date().getFullYear()}`;
  const details = [
    [t.hero.cardBackGraduation, t.hero.cardBackGraduationValue],
    [t.home.gpa, `${gpa} / 4.00`],
    ["Email", personalData.email],
  ];

  return (
    <div ref={sceneRef} className="pass-scene" onPointerMove={followPointer} onPointerLeave={rest}>
      <div className="pass-entrance" data-in-view={inView}>
        <motion.div className="pass-mount" style={{ rotate: reducedMotion ? 0 : swing }}>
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

            <span className="pass-face" aria-hidden={flipped} style={{ transform: "translateZ(6px)" }}>
              <span className="pass-card pass-front">
                <img src={getAssetPath(personalData.profileCardImage || personalData.image)} alt={personalData.name} draggable={false} className="pass-photo" />
                <span className="pass-heading">
                  <Fingerprint className="pass-mark" aria-hidden="true" />
                  <span className="pass-heading-title heading-text">{t.home.pass}</span>
                  <span className="pass-subtitle metadata-text">{portfolioSubtitle}</span>
                </span>
                <span className="pass-caption">
                  <span className="pass-name display-title">{shortName}</span>
                  <span className="pass-role heading-text">{t.hero.title}</span>
                  <span className="pass-degree metadata-text">{t.hero.cardRole}</span>
                </span>
              </span>
              <span className="pass-eyelet" />
              <motion.span className="pass-sheen" style={{ backgroundPosition }} />
            </span>

            <span className="pass-face" aria-hidden={!flipped} style={{ transform: "rotateY(180deg) translateZ(6px)" }}>
              <span className="pass-card pass-back">
                <span className="pass-back-heading">
                  <span className="pass-back-name display-title">{personalData.name}</span>
                  <span className="pass-subtitle metadata-text">{portfolioSubtitle}</span>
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
              <span className="pass-eyelet" />
            </span>
          </motion.button>
          <span className="pass-lanyard" aria-hidden="true">
            <span className="pass-lanyard-strap" />
            <span className="pass-lanyard-ring" />
            <span className="pass-lanyard-clip" />
          </span>
        </motion.div>
      </div>

      <p className="pass-label text-xs leading-relaxed text-neutral-300/80">{t.home.flipHint}</p>
    </div>
  );
}
