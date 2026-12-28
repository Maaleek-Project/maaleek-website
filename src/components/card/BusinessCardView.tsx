import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { displayUrl, type PublicCard, type PublicCardCompany } from "@/lib/public-card";
import "./business-card.css";

/**
 * Carte de visite Maaleek (recto / verso), rendu identique à l'aperçu de l'espace business :
 * gabarit, couleurs, police, papier et logo de l'entreprise. Sans entreprise : charte Maaleek.
 */

/** Charte Maaleek pour les cartes personnelles (couleurs de l'application). */
const MAALEEK_STYLE: PublicCardCompany = {
  name: "Maaleek",
  slogan: "Avec vous, et partout ailleurs.",
  logo: "/images/icon.png",
  back_logo: null,
  primary_color: "#0b1628",
  background_color: "#fbf7ef",
  text_color: "#0b1628",
  accent_color: "#2575b6",
  template: "classic",
  font: "poppins",
  paper: "cotton",
  logo_icon: "none",
  logo_scale: 100,
  logo_animation: "static",
};

const FONTS: Record<string, { family: string; google: string }> = {
  poppins: { family: "'Poppins', sans-serif", google: "Poppins:wght@400;600;700;800" },
  montserrat: { family: "'Montserrat', sans-serif", google: "Montserrat:wght@400;600;700;800" },
  playfair: { family: "'Playfair Display', serif", google: "Playfair+Display:wght@400;600;700;800" },
  lora: { family: "'Lora', serif", google: "Lora:wght@400;600;700" },
  inter: { family: "'Inter', sans-serif", google: "Inter:wght@400;600;700;800" },
  space_grotesk: { family: "'Space Grotesk', sans-serif", google: "Space+Grotesk:wght@400;600;700" },
};

const ICONS: Record<string, string> = {
  briefcase: "M4 7h16a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zm5-3h6a1 1 0 011 1v2H8V5a1 1 0 011-1zM3 12h18",
  building: "M5 21V4a1 1 0 011-1h8a1 1 0 011 1v17M15 9h3a1 1 0 011 1v11M3 21h18M8 7h1M11 7h1M8 11h1M11 11h1M8 15h1M11 15h1",
  rocket: "M12 15l-3-3a12 12 0 016-8 7 7 0 015 0 7 7 0 010 5 12 12 0 01-8 6zM9 12H5l2-4h4M12 15v4l4-2v-4M6 16c-1.5 1-2 4-2 4s3-.5 4-2",
  leaf: "M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7",
  diamond: "M6 3h12l3 6-9 12L3 9l3-6zM3 9h18M9 3l3 18M15 3l-3 18",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z",
};

/** Texte lisible (sombre/clair) sur un fond donné. */
function readableOn(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#ffffff";
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.45 ? "#111111" : "#ffffff";
}

/** Bruit papier généré en SVG (aucune image à charger). */
const noise = (freq: string, oct = 3) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='${oct}' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const PAPERS: Record<string, CSSProperties> = {
  matte: { backgroundImage: noise("1.2", 2), opacity: 0.05, mixBlendMode: "multiply" },
  grain: { backgroundImage: noise(".75", 4), opacity: 0.16, mixBlendMode: "multiply" },
  cotton: {
    backgroundImage: `${noise(".012 .32", 3)}, ${noise(".9", 3)}`,
    backgroundSize: "260px 260px, 220px 220px",
    opacity: 0.14,
    mixBlendMode: "multiply",
  },
  kraft: { background: `${noise(".02 .5", 3)}, linear-gradient(#b98d5f, #a67b4f)`, opacity: 0.42, mixBlendMode: "multiply" },
  metallic: {},
  softtouch: {
    background: `radial-gradient(120% 90% at 30% 20%, transparent 40%, rgba(0, 0, 0, .12)), ${noise("1.6", 2)}`,
    opacity: 0.55,
    mixBlendMode: "multiply",
  },
};

/** Charge la police Google de la carte (une seule fois par famille). */
function useCardFont(font: string) {
  useEffect(() => {
    const spec = FONTS[font];
    if (!spec) return;
    const id = `card-font-${font}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${spec.google}&display=swap`;
    document.head.appendChild(link);
  }, [font]);
}

const PhoneIcon = () => (
  <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
);
const MailIcon = () => (
  <>
    <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
    <path d="M22 6l-10 7L2 6" />
  </>
);
const PinIcon = () => (
  <>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </>
);

interface Props {
  card: PublicCard;
  /** Face visible : verso si vrai. */
  flipped: boolean;
}

const BusinessCardView = ({ card, flipped }: Props) => {
  const style = card.company ?? MAALEEK_STYLE;
  const personal = !card.company;
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useCardFont(style.font);

  const vars = {
    "--primary": style.primary_color,
    "--accent": style.accent_color,
    "--bg": style.background_color,
    "--text": style.text_color,
    "--on-primary": readableOn(style.primary_color),
    "--logo-scale": String(Math.min(140, Math.max(60, style.logo_scale || 100)) / 100),
    fontFamily: (FONTS[style.font] ?? FONTS.poppins).family,
    transform: `rotateX(${tilt.x}deg) rotateY(${(flipped ? 180 : 0) + tilt.y}deg)`,
  } as CSSProperties;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: -((e.clientY - r.top) / r.height - 0.5) * 12, y: ((e.clientX - r.left) / r.width - 0.5) * 16 });
  };

  const iconPath = style.logo_icon !== "none" ? ICONS[style.logo_icon] ?? null : null;
  // Comme dans l'espace business : un pictogramme choisi prime sur l'image importée.
  const image = !iconPath ? style.logo : null;
  const initials =
    style.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase() || "M";

  const logo = (back = false) => (
    <div className={`bc-logo bc-anim-${style.logo_animation}${image ? " bc-logo--image" : ""}`}>
      {image ? (
        <img src={(back && style.back_logo) || image} alt={`Logo ${style.name}`} />
      ) : iconPath ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={iconPath} />
        </svg>
      ) : (
        <span className="bc-initials">{initials}</span>
      )}
    </div>
  );

  const brand = (
    <div className="bc-brand">
      <p className="bc-company">{style.name}</p>
      {style.slogan && <p className="bc-slogan">{style.slogan}</p>}
    </div>
  );

  const person = (
    <div className="bc-person">
      <p className="bc-name">{card.full_name}</p>
      {card.job && <p className="bc-job">{card.job}</p>}
    </div>
  );

  const contacts: { key: string; href: string; label: string; icon: ReactNode; external?: boolean }[] = [
    card.phone && { key: "phone", href: card.phone_href, label: card.phone, icon: <PhoneIcon /> },
    card.second_phone && { key: "phone2", href: card.second_phone_href, label: card.second_phone, icon: <PhoneIcon /> },
    card.email && { key: "email", href: `mailto:${card.email}`, label: card.email, icon: <MailIcon /> },
    card.address && {
      key: "address",
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(card.address)}`,
      label: card.address,
      icon: <PinIcon />,
      external: true,
    },
  ].filter(Boolean) as { key: string; href: string; label: string; icon: ReactNode; external?: boolean }[];

  const contactList = (
    <ul className="bc-contacts">
      {contacts.map((c) => (
        <li key={c.key}>
          <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {c.icon}
            </svg>
            <span>{c.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );

  const paper = (
    <div
      className={`bc-paper${style.paper === "metallic" ? " bc-paper--metallic" : ""}${style.paper === "cotton" ? " bc-paper--cotton" : ""}`}
      style={PAPERS[style.paper] ?? PAPERS.matte}
      aria-hidden="true"
    />
  );

  const template = ["classic", "minimal", "executive", "creative"].includes(style.template) ? style.template : "classic";

  const front = (() => {
    switch (template) {
      case "minimal":
        return (
          <>
            <aside className="bc-band">{logo()}</aside>
            <div className="bc-body">
              {brand}
              {person}
              {contactList}
            </div>
          </>
        );
      case "executive":
        return (
          <>
            <header className="bc-crown">
              {logo()}
              {brand}
            </header>
            <div className="bc-body">
              <span className="bc-rule" />
              {person}
              <span className="bc-rule" />
              {contactList}
            </div>
          </>
        );
      case "creative":
        return (
          <>
            <div className="bc-shape" aria-hidden="true" />
            <div className="bc-shape bc-shape--2" aria-hidden="true" />
            <div className="bc-body">
              <div className="bc-head">{logo()}</div>
              {brand}
              {person}
              {contactList}
            </div>
          </>
        );
      default:
        return (
          <div className="bc-body">
            <div className="bc-head">
              {logo()}
              {brand}
            </div>
            <span className="bc-divider" />
            {person}
            {contactList}
          </div>
        );
    }
  })();

  return (
    <div className="bc-stage" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="bc-card3d" style={vars}>
        <div className={`bc-face bc-face--front bc-tpl-${template}${personal ? " bc-personal" : ""}`} aria-hidden={flipped}>
          {front}
          {paper}
        </div>

        <div className={`bc-face bc-face--back${personal ? " bc-personal" : ""}`} aria-hidden={!flipped}>
          <span className="bc-back-foot">maaleek</span>
          <div className="bc-back-inner">
            {logo(true)}
            <p className="bc-back-company">{style.name}</p>
            {style.slogan && <p className="bc-back-slogan">{style.slogan}</p>}
          </div>
          {/* Verso : site web et réseaux sociaux (les coordonnées sont au recto). */}
          {(card.website || card.linkedin || card.facebook) && (
            <div className="bc-back-links">
              {card.website && (
                <a className="bc-back-link" href={card.website} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
                  </svg>
                  <span>{displayUrl(card.website)}</span>
                </a>
              )}
              <span className="bc-back-socials">
                {card.linkedin && (
                  <a className="bc-back-social" href={card.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    in
                  </a>
                )}
                {card.facebook && (
                  <a className="bc-back-social" href={card.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    f
                  </a>
                )}
              </span>
            </div>
          )}
          {paper}
        </div>
      </div>
    </div>
  );
};

export default BusinessCardView;
