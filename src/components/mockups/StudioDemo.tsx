import { useState, type CSSProperties } from "react";
import { Globe, Mail, MapPin, Phone, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

// Démo du studio « Carte de visite » de l'espace Maaleek Business :
// mêmes gabarits, papiers et logique de couleurs que l'outil réel.

type Template = "classic" | "minimal" | "executive" | "creative";
type Paper = "matte" | "grain" | "cotton" | "kraft" | "metallic" | "softtouch";

const templates: { value: Template; label: string }[] = [
  { value: "classic", label: "Classique" },
  { value: "minimal", label: "Minimaliste" },
  { value: "executive", label: "Exécutif" },
  { value: "creative", label: "Créatif" },
];

const papers: { value: Paper; label: string }[] = [
  { value: "matte", label: "Couché mat" },
  { value: "grain", label: "Granulé" },
  { value: "cotton", label: "Coton Luxe" },
  { value: "kraft", label: "Kraft" },
  { value: "metallic", label: "Nacré" },
  { value: "softtouch", label: "Soft-touch" },
];

const palettes = [
  { name: "Marine & Or", primary: "#0b1f3a", accent: "#c9a227", bg: "#ffffff", text: "#111827" },
  { name: "Ébène & Argent", primary: "#111111", accent: "#9ca3af", bg: "#fafafa", text: "#111111" },
  { name: "Émeraude & Champagne", primary: "#064e3b", accent: "#d4b483", bg: "#fbfaf6", text: "#0f2a22" },
  { name: "Bordeaux & Rosé", primary: "#5b1530", accent: "#e0a899", bg: "#fffaf8", text: "#2b0f18" },
];

// Texture de papier (bruit SVG + reflets), posée au-dessus du fond.
const noise = (freq: string, opacity: number) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='${opacity}'/%3E%3C/svg%3E")`;

const paperOverlay: Record<Paper, CSSProperties> = {
  matte: { backgroundImage: noise("1.2", 0.35), mixBlendMode: "multiply", opacity: 0.15 },
  grain: { backgroundImage: noise(".75", 0.6), mixBlendMode: "multiply", opacity: 0.35 },
  cotton: { backgroundImage: `${noise(".012 .32", 0.5)}, ${noise(".9", 0.5)}`, mixBlendMode: "multiply", opacity: 0.2 },
  kraft: { backgroundImage: `${noise(".02 .5", 0.7)}, linear-gradient(#b98d5f, #a67b4f)`, mixBlendMode: "multiply", opacity: 0.45 },
  metallic: {
    backgroundImage: "linear-gradient(115deg, transparent 25%, rgba(255,255,255,.6) 45%, transparent 62%), linear-gradient(135deg, rgba(255,214,236,.35), rgba(206,232,255,.35), rgba(231,255,222,.35))",
    mixBlendMode: "soft-light",
  },
  softtouch: { backgroundImage: `radial-gradient(120% 90% at 30% 20%, transparent 40%, rgba(0,0,0,.14)), ${noise("1.6", 0.4)}`, mixBlendMode: "multiply", opacity: 0.6 },
};

const contacts = [
  { icon: Phone, text: "+225 07 08 45 92 10" },
  { icon: Mail, text: "awa@baticorp.ci" },
  { icon: Globe, text: "baticorp.ci" },
  { icon: MapPin, text: "Cocody, Abidjan" },
];

const Logo = ({ size = 44, style }: { size?: number; style?: CSSProperties }) => (
  <div className="flex shrink-0 items-center justify-center rounded-xl" style={{ width: size, height: size, ...style }}>
    <Rocket style={{ width: size * 0.5, height: size * 0.5 }} />
  </div>
);

const Contacts = ({ accent, max = 4, cols = 1 }: { accent: string; max?: number; cols?: number }) => (
  <ul className={cn("grid gap-1.5 text-[11px] sm:text-xs", cols === 2 && "grid-cols-2 gap-x-4")}>
    {contacts.slice(0, max).map(({ icon: Icon, text }) => (
      <li key={text} className="flex min-w-0 items-center gap-2">
        <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
        <span className="truncate opacity-80">{text}</span>
      </li>
    ))}
  </ul>
);

const StudioDemo = ({ className }: { className?: string }) => {
  const [template, setTemplate] = useState<Template>("classic");
  const [paper, setPaper] = useState<Paper>("cotton");
  const [palette, setPalette] = useState(palettes[0]);
  const p = palette;
  const brand = (
    <div className="min-w-0">
      <p className="truncate font-display text-sm font-bold uppercase tracking-[0.14em] sm:text-base">Baticorp</p>
      <p className="truncate text-[11px] opacity-60">Bâtir durablement</p>
    </div>
  );
  const person = (center = false) => (
    <div className={cn(center && "text-center")}>
      <p className="font-display text-lg font-bold leading-tight sm:text-xl">Awa Koné</p>
      <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: p.accent }}>Directrice commerciale</p>
    </div>
  );

  return (
    <div className={cn("rounded-[2rem] bg-white p-5 shadow-elegant ring-1 ring-border sm:p-7", className)}>
      {/* Aperçu */}
      <div className="perspective">
        <div
          className="relative aspect-[85/55] w-full overflow-hidden rounded-2xl shadow-large transition-colors duration-500"
          style={{ background: p.bg, color: p.text }}
          role="img"
          aria-label={`Carte de visite, gabarit ${templates.find((t) => t.value === template)?.label}, papier ${papers.find((x) => x.value === paper)?.label}`}
        >
          {template === "classic" && (
            <div className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Logo style={{ background: p.primary, color: "#fff" }} />
                {brand}
              </div>
              <div className="my-auto h-px opacity-15" style={{ background: p.text }} />
              <div className="flex items-end justify-between gap-4">
                {person()}
                <div className="hidden w-1/2 sm:block"><Contacts accent={p.accent} max={3} /></div>
              </div>
            </div>
          )}

          {template === "minimal" && (
            <div className="grid h-full grid-cols-[27%_1fr]">
              <div className="flex items-center justify-center" style={{ background: p.primary, color: "#fff" }}>
                <Logo style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,.35)" }} />
              </div>
              <div className="flex flex-col p-5 sm:p-6">
                {brand}
                <div className="mt-auto space-y-2.5">
                  {person()}
                  <Contacts accent={p.accent} max={3} />
                </div>
              </div>
            </div>
          )}

          {template === "executive" && (
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3 px-5 py-3.5 sm:px-6" style={{ background: p.primary, color: "#fff", borderBottom: `3px solid ${p.accent}` }}>
                <Logo size={36} style={{ background: "rgba(255,255,255,.12)" }} />
                {brand}
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-5 sm:px-6">
                {person(true)}
                <span className="h-px w-16" style={{ background: p.accent }} />
                <Contacts accent={p.accent} cols={2} />
              </div>
            </div>
          )}

          {template === "creative" && (
            <div className="relative h-full">
              <div className="absolute -right-[12%] -top-[30%] aspect-square w-[52%] rotate-[28deg] rounded-[2rem]" style={{ background: p.primary }} />
              <div className="absolute -bottom-[34%] right-[8%] aspect-square w-[24%] rounded-full opacity-90" style={{ background: p.accent }} />
              <div className="relative flex h-full w-[64%] flex-col p-5 sm:p-6">
                <Logo size={38} style={{ background: p.primary, color: "#fff" }} />
                <div className="mt-2">{brand}</div>
                <div className="mt-auto space-y-2">
                  {person()}
                  <Contacts accent={p.accent} max={2} />
                </div>
              </div>
            </div>
          )}

          {/* Papier */}
          <div className="pointer-events-none absolute inset-0 transition-all duration-500" style={paperOverlay[paper]} />
        </div>
      </div>

      {/* Réglages */}
      <div className="mt-6 space-y-4">
        <fieldset>
          <legend className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Gabarit</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {templates.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setTemplate(t.value)}
                aria-pressed={template === t.value}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-colors",
                  template === t.value ? "bg-ink text-white ring-ink" : "bg-white text-foreground ring-border hover:bg-muted",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Papier</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {papers.map((x) => (
              <button
                key={x.value}
                type="button"
                onClick={() => setPaper(x.value)}
                aria-pressed={paper === x.value}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-colors",
                  paper === x.value ? "bg-primary text-white ring-primary" : "bg-white text-foreground ring-border hover:bg-muted",
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Couleurs</legend>
          <div className="mt-2 flex gap-3">
            {palettes.map((pal) => (
              <button
                key={pal.name}
                type="button"
                onClick={() => setPalette(pal)}
                aria-pressed={palette.name === pal.name}
                aria-label={pal.name}
                title={pal.name}
                className={cn(
                  "flex h-10 w-10 -rotate-45 overflow-hidden rounded-full ring-offset-2 transition-shadow",
                  palette.name === pal.name ? "ring-2 ring-primary" : "ring-1 ring-border",
                )}
              >
                <span className="flex-1" style={{ background: pal.primary }} />
                <span className="flex-1" style={{ background: pal.accent }} />
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
};

export default StudioDemo;
