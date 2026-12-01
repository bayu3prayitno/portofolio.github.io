import { useEffect, useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { personalData } from "../../data/portfolioData";

// Java and Madura, one "#" per 0.2 degrees.
const JAVA = [
  "....###..##.....................................",
  "...##########...................................",
  "..##############................................",
  "..###############...........##..................",
  ".#################..........######..............",
  "......################################.######...",
  ".......###############################.####.....",
  ".......###############################..........",
  "...........############################.........",
  "...............####..##########################.",
  ".........................######################.",
  "...........................####################.",
  "..................................#############.",
  "...........................................####.",
];
const PIN = { x: 26, y: 5 };

const dots = JAVA.flatMap((row, y) => [...row].flatMap((cell, x) => (cell === "#" ? `M${x} ${y}h0` : []))).join("");

const formatTime = (language) =>
  new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" }).format(new Date());

export default function LocationTile() {
  const { language } = useLanguage();
  const [, tick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => tick((count) => count + 1), 15000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="relative z-10">
        <p className="heading-text text-sm text-white">{personalData.location}</p>
        <p className="metadata-text mt-0.5 text-xs tabular-nums text-neutral-400">{formatTime(language)} WIB, GMT+7</p>
      </div>
      <svg aria-hidden="true" viewBox="-1 -1 50 16" className="location-map">
        <path d={dots} stroke="rgba(255,255,255,0.24)" strokeWidth="0.55" strokeLinecap="round" />
        <circle cx={PIN.x} cy={PIN.y} r="2.2" className="location-pulse" />
        <circle cx={PIN.x} cy={PIN.y} r="0.8" fill="#4ade80" />
      </svg>
    </>
  );
}
