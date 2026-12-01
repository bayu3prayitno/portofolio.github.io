/* eslint-disable react/prop-types */
import { Github, Instagram, Linkedin, Mail, Send } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import Dialog from "./Dialog";

const fieldClass = "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-neutral-400 focus:border-emerald-400 focus:outline-none sm:text-sm";

export default function ContactDialog({ social, onClose }) {
  const { t } = useLanguage();

  const links = [
    { label: "Email", href: social.email, Icon: Mail },
    { label: "LinkedIn", href: social.linkedin, Icon: Linkedin },
    { label: "GitHub", href: social.github, Icon: Github },
    { label: "Instagram", href: social.instagram, Icon: Instagram },
  ].filter((link) => link.href);

  const sendToWhatsApp = (event) => {
    event.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(event.currentTarget));
    const text = `${t.contact.waIntro} *${name}* (${email}).\n\n${message}`;
    window.open(`${social.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    event.currentTarget.reset();
  };

  return (
    <Dialog title={`${t.contact.titlePrefix} ${t.contact.titleHighlight}`} closeLabel={t.home.close} onClose={onClose}>
      <p className="text-sm leading-relaxed text-neutral-400">{t.contact.subtitle}</p>

      <form onSubmit={sendToWhatsApp} className="mt-5 grid gap-3 sm:grid-cols-2">
        <input name="name" required autoComplete="name" aria-label={t.contact.placeholderName} placeholder={t.contact.placeholderName} className={fieldClass} />
        <input name="email" type="email" required autoComplete="email" aria-label={t.contact.placeholderEmail} placeholder={t.contact.placeholderEmail} className={fieldClass} />
        <textarea name="message" rows="4" required aria-label={t.contact.placeholderMessage} placeholder={t.contact.placeholderMessage} className={`${fieldClass} resize-none sm:col-span-2`} />
        <button type="submit" className="pill pill-light sm:col-span-2">
          <Send size={16} aria-hidden="true" />
          {t.contact.sendBtn}
        </button>
      </form>

      <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="pill pill-dark">
              <Icon size={16} aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
