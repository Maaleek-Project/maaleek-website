import { BellRing, Cake, CalendarClock, Flame, Mail, MessageCircle, NotebookPen, Phone, Sparkles, Trophy } from "lucide-react";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

// Fonctionnalités réelles de l'app : relances (appel, SMS, WhatsApp, e-mail), notes et contexte,
// rappels, anniversaires, bilan du vendredi 17 h, réactivation après 60 jours, niveaux / badges / missions.

const points = [
  {
    icon: Phone,
    title: "Relancez en un geste",
    text: "Appel, SMS, WhatsApp ou e-mail, directement depuis la carte. Chaque relance compte dans vos statistiques.",
  },
  {
    icon: NotebookPen,
    title: "Notez le contexte",
    text: "« Rencontré au salon de l'Agriculture » : une note sur chaque contact, pour toujours savoir d'où il vient.",
  },
  {
    icon: CalendarClock,
    title: "Programmez un rappel",
    text: "Choisissez une date : Maaleek vous prévient le jour venu pour que vous ne laissiez rien refroidir.",
  },
  {
    icon: Cake,
    title: "N'oubliez aucun anniversaire",
    text: "Un petit message au bon moment fait souvent plus qu'un long rendez-vous.",
  },
];

const followUps = [
  { initials: "MT", name: "Mariam Traoré", note: "Partenariat logistique · rappel prévu", color: "bg-[#06B6D4]" },
  { initials: "SD", name: "Serge Diabaté", note: "Silencieux depuis 2 mois", color: "bg-[#8B5CF6]", dormant: true },
];

const Relationships = () => (
  <section id="relations" className="relative overflow-hidden py-24 lg:py-32">
    <div className="absolute -right-40 top-20 h-[26rem] w-[26rem] rounded-full bg-accent/15 blur-3xl" />

    <div className="container-page relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
      {/* Texte */}
      <div>
        <Reveal>
          <span className="eyebrow">Relations</span>
          <h2 className="section-title mt-5">
            Une carte échangée,
            <br /> c'est le début. <span className="text-primary">Pas la fin.</span>
          </h2>
          <p className="section-lead mt-5 max-w-xl">
            Un réseau se construit dans la durée. Maaleek vous dit qui relancer, quand le faire,
            et vous permet de le faire sans quitter l'application.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <p.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-foreground">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10 flex items-start gap-4 rounded-2xl bg-muted/70 p-5">
          <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(87_55%_35%)]" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Progressez en jouant le jeu.</span> Niveaux,
            badges, missions de la semaine et série de semaines actives : vos efforts de networking se voient,
            et ils deviennent une habitude.
          </p>
        </Reveal>
      </div>

      {/* Visuel */}
      <Reveal delay={120} className="relative mx-auto w-full max-w-[520px]">
        <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-transparent to-accent/25 blur-2xl" />

        <div className="relative space-y-4">
          {/* Bilan du vendredi */}
          <div className="ml-auto w-[88%] animate-float rounded-2xl bg-ink p-4 text-white shadow-large" style={{ animationDelay: "-2s" }}>
            <div className="flex items-center gap-2 text-xs font-semibold text-accent">
              <BellRing className="h-4 w-4" /> Vendredi · 17:00
            </div>
            <p className="mt-2 font-display text-base font-bold">Votre bilan de la semaine</p>
            <p className="mt-1 text-sm leading-snug text-white/70">
              4 nouveaux contacts, 6 relances. 2 personnes attendent encore de vos nouvelles.
            </p>
          </div>

          {/* À relancer */}
          <div className="rounded-3xl bg-white p-5 shadow-elegant ring-1 ring-border">
            <div className="flex items-center justify-between">
              <p className="font-display text-base font-bold text-foreground">À relancer</p>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">Aujourd'hui</span>
            </div>
            <div className="mt-4 space-y-3">
              {followUps.map((c) => (
                <div key={c.name} className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white", c.color)}>
                    {c.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-foreground">{c.name}</p>
                    <p className={cn("truncate text-xs", c.dormant ? "font-semibold text-amber-600" : "text-muted-foreground")}>
                      {c.dormant && <Flame className="-mt-0.5 mr-1 inline h-3 w-3" />}
                      {c.note}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    {[Phone, MessageCircle, Mail].map((Icon, i) => (
                      <span
                        key={i}
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full",
                          i === 0 ? "bg-primary text-white" : "bg-white text-primary ring-1 ring-border",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-accent/15 px-3 py-2.5 text-xs font-semibold text-[hsl(87_55%_28%)]">
              <Sparkles className="h-4 w-4" /> Relancer Serge ravivera une relation endormie.
            </p>
          </div>

          {/* Anniversaire */}
          <div className="w-[78%] animate-float rounded-2xl bg-white p-3.5 shadow-large ring-1 ring-border" style={{ animationDelay: "-4s" }}>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100">
                <Cake className="h-4 w-4 text-amber-600" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground">C'est l'anniversaire de Yao Kouassi</p>
                <p className="text-[11px] text-muted-foreground">Un message pour lui souhaiter ?</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Relationships;
