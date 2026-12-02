import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Building2,
  Clapperboard,
  LogIn,
  Mail,
  Megaphone,
  Palette,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/Reveal";
import StudioDemo from "@/components/mockups/StudioDemo";
import DashboardMockup from "@/components/mockups/DashboardMockup";
import QrPattern from "@/components/mockups/QrPattern";
import { site, telHref } from "@/config/site";
import { usePageMeta } from "@/hooks/use-page-meta";
import { cn } from "@/lib/utils";

const demoHref = `mailto:${site.contact.email}?subject=${encodeURIComponent(
  "Maaleek Business — demande de démonstration",
)}&body=${encodeURIComponent(
  "Bonjour,\n\nNous souhaitons découvrir Maaleek Business.\n\nEntreprise :\nNombre de collaborateurs :\nVille :\nTéléphone :\n\nMerci !",
)}`;

const studioPoints = [
  "4 gabarits : Classique, Minimaliste, Exécutif, Créatif",
  "6 papiers numériques, dont le Coton Luxe 400 g",
  "Vos couleurs, votre typographie et votre logo, animé si vous le souhaitez",
  "Appliqué automatiquement à la carte de chaque collaborateur",
];

const teamSteps = [
  { icon: UserPlus, title: "Ajout par numéro", text: "Déjà sur Maaleek ? La personne est rattachée. Sinon, son compte est créé pour elle." },
  { icon: Bell, title: "Son réseau est prévenu", text: "Ses contacts apprennent qu'elle a rejoint votre entreprise, et sa carte porte vos couleurs." },
  { icon: UserMinus, title: "Départ maîtrisé", text: "Au départ d'un collaborateur, sa carte ne vous représente plus, et l'historique reste consultable." },
];

const team = [
  { initials: "AK", name: "Awa Koné", job: "Directrice commerciale", shares: 214, reminders: 96 },
  { initials: "YK", name: "Yao Kouassi", job: "Chargé d'affaires", shares: 187, reminders: 71 },
  { initials: "MT", name: "Mariam Traoré", job: "Responsable partenariats", shares: 142, reminders: 58 },
];

const reach = [
  {
    icon: Clapperboard,
    title: "Stories de 24 h",
    text: "Texte, image ou vidéo de 10 secondes, affichés à vos abonnés comme sur les réseaux sociaux.",
  },
  {
    icon: Sparkles,
    title: "Pub de 5 secondes",
    text: "Un message affiché à l'ouverture de la carte de vos collaborateurs : une offre, un événement, un lancement.",
  },
  {
    icon: QrCode,
    title: "QR code d'abonnement",
    text: "Affichez-le en boutique, sur un stand ou un flyer : un scan dans l'app, et la personne suit votre entreprise.",
  },
];

const steps = [
  { title: "Contactez-nous", text: "Par e-mail ou téléphone : nous échangeons sur vos besoins et votre équipe." },
  {
    title: "Nous créons votre espace",
    text: "Votre gérant reçoit ses accès. S'il utilise déjà Maaleek, son compte existant est simplement rattaché.",
  },
  { title: "Composez votre carte", text: "Dans le studio : gabarit, papier, couleurs et logo. Aperçu recto/verso en direct." },
  { title: "Ajoutez vos collaborateurs", text: "Un numéro suffit. Leur carte prend vos couleurs immédiatement." },
];

const faqs = [
  {
    q: "Combien coûte Maaleek Business ?",
    a: "L'offre est adaptée à la taille de votre équipe. Contactez-nous pour recevoir une proposition et organiser une démonstration.",
  },
  {
    q: "Mes collaborateurs doivent-ils installer l'application ?",
    a: "Oui, la carte de visite vit dans l'application Maaleek, gratuite sur Google Play. Si un collaborateur n'a pas encore de compte, il est créé lors de son ajout.",
  },
  {
    q: "Que se passe-t-il quand un collaborateur quitte l'entreprise ?",
    a: "Vous le retirez depuis l'espace entreprise : sa carte ne porte plus vos couleurs ni votre nom, et vous conservez l'historique de son passage. Vous pouvez le réintégrer plus tard.",
  },
  {
    q: "Qui voit nos publicités ?",
    a: "Les personnes abonnées à votre entreprise, en stories pendant 24 h. La pub de 5 secondes est vue par toute personne qui ouvre la carte d'un de vos collaborateurs.",
  },
  {
    q: "Peut-on mesurer l'efficacité de nos équipes ?",
    a: "Oui : partages de cartes et relances par collaborateur, vues de vos publicités et évolution de l'effectif sont visibles dans votre tableau de bord.",
  },
];

const BusinessPage = () => {
  usePageMeta({
    title: "Maaleek Business | Les cartes de visite digitales de votre entreprise",
    description:
      "Équipez vos collaborateurs de cartes de visite digitales à vos couleurs, communiquez avec vos clients en stories et mesurez les partages et relances de vos équipes.",
    path: "/entreprises",
  });

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-[72px]">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-primary/15 blur-3xl" />
        <div className="container-page relative grid grid-cols-1 items-center gap-14 pb-20 pt-12 lg:grid-cols-[1fr_1.05fr] lg:pt-20">
          <div>
            <span className="eyebrow animate-slide-up">
              <Building2 className="h-3.5 w-3.5" /> Maaleek Business
            </span>
            <h1
              className="mt-6 animate-slide-up font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Une équipe, <span className="text-gradient">une seule image.</span>
            </h1>
            <p
              className="mt-6 max-w-xl animate-slide-up text-lg leading-relaxed text-muted-foreground sm:text-xl"
              style={{ animationDelay: "160ms" }}
            >
              Chaque collaborateur porte une carte de visite digitale aux couleurs de votre entreprise.
              Vous communiquez avec votre audience et vous voyez ce que vos équipes en font.
            </p>
            <div className="mt-9 flex animate-slide-up flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              <a
                href={demoHref}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary"
              >
                Demander une démo <ArrowRight className="h-4 w-4" />
              </a>
              {site.businessSpaceUrl ? (
                <a
                  href={site.businessSpaceUrl}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold text-foreground ring-1 ring-border transition-colors hover:bg-muted"
                >
                  <LogIn className="h-4 w-4" /> Accéder à mon espace
                </a>
              ) : (
                <a
                  href={telHref(site.contact.phones[0])}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold text-foreground ring-1 ring-border transition-colors hover:bg-muted"
                >
                  <Phone className="h-4 w-4" /> {site.contact.phones[0]}
                </a>
              )}
            </div>
            <p className="mt-6 animate-slide-up text-sm text-muted-foreground" style={{ animationDelay: "320ms" }}>
              Essayez le studio <span className="lg:hidden">ci-dessous</span><span className="hidden lg:inline">ci-contre</span> : c'est celui de votre futur espace entreprise.
            </p>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "200ms" }}>
            <StudioDemo />
          </div>
        </div>
      </section>

      {/* ── Studio ── */}
      <section className="bg-muted/50 py-24 lg:py-28">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow"><Palette className="h-3.5 w-3.5" /> Studio carte de visite</span>
            <h2 className="section-title mt-5">Votre charte, sur chaque carte. Sans graphiste.</h2>
            <p className="section-lead mt-5">
              Composez une fois la carte de l'entreprise : chaque collaborateur la retrouve dans son
              application, avec ses propres nom, fonction et coordonnées.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="space-y-4">
              {studioPoints.map((point) => (
                <li key={point} className="flex gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-border">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="font-medium text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Équipes ── */}
      <section className="py-24 lg:py-28">
        <div className="container-page">
          <Reveal className="max-w-3xl">
            <span className="eyebrow"><Users className="h-3.5 w-3.5" /> Vos équipes</span>
            <h2 className="section-title mt-5">Vos collaborateurs sont votre meilleure vitrine.</h2>
            <p className="section-lead mt-5">
              Arrivées, départs, activité : tout se gère depuis l'espace entreprise, et chacun garde sa
              propre carte dans sa poche.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-6">
              {teamSteps.map((s, i) => (
                <Reveal key={s.title} delay={i * 80} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="overflow-hidden rounded-3xl bg-white shadow-elegant ring-1 ring-border">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <p className="font-display font-bold text-foreground">Collaborateurs actifs</p>
                <span className="text-xs text-muted-foreground">Depuis leur arrivée · exemple</span>
              </div>
              <div className="divide-y divide-border">
                <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <span>Collaborateur</span><span className="w-16 text-right">Partages</span><span className="w-16 text-right">Relances</span>
                </div>
                {team.map((m) => (
                  <div key={m.name} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 px-5 py-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{m.initials}</span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-foreground">{m.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{m.job}</p>
                      </div>
                    </div>
                    <span className="w-16 text-right font-display font-bold text-primary">{m.shares}</span>
                    <span className="w-16 text-right font-display font-bold text-[hsl(87_55%_32%)]">{m.reminders}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Visibilité ── */}
      <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-28">
        <div className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="container-page relative">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
              <Megaphone className="h-3.5 w-3.5" /> Visibilité
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              Parlez directement à votre audience.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {reach.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <r.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{r.text}</p>
                {r.icon === QrCode && (
                  <div className="mt-6 w-24 rounded-xl bg-white p-2">
                    <QrPattern seed={7} className="h-full w-full text-ink" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pilotage ── */}
      <section className="py-24 lg:py-28">
        <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow"><BarChart3 className="h-3.5 w-3.5" /> Pilotage</span>
            <h2 className="section-title mt-5">Ce que vos cartes rapportent, enfin visible.</h2>
            <p className="section-lead mt-5">
              Combien de cartes vos équipes partagent, combien de clients elles relancent, quelles
              publicités sont vues : un tableau de bord clair, mis à jour en continu.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Send, text: "Partages de cartes" },
                { icon: Phone, text: "Relances de vos équipes" },
                { icon: Megaphone, text: "Vues et audience des pubs" },
                { icon: Users, text: "Évolution de l'effectif" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 rounded-xl bg-muted/70 px-4 py-3 text-sm font-semibold text-foreground">
                  <Icon className="h-4 w-4 text-primary" /> {text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/25 to-accent/20 opacity-70 blur-2xl" />
            <DashboardMockup className="relative" />
          </Reveal>
        </div>
      </section>

      {/* ── Démarrer ── */}
      <section className="bg-muted/50 py-24 lg:py-28">
        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Démarrer</span>
            <h2 className="section-title mt-5">Votre équipe équipée en quelques jours.</h2>
          </Reveal>
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-border">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-sm font-bold text-ink">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <span className="eyebrow">Questions des entreprises</span>
            <h2 className="section-title mt-5">Avant de vous lancer.</h2>
            <p className="section-lead mt-5 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
              Les échanges de cartes restent soumis à l'accord de chacun.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="rounded-2xl border border-border bg-white px-6 shadow-soft data-[state=open]:shadow-medium"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline sm:text-lg">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="pb-24 lg:pb-32">
        <div className="container-page">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[hsl(207_70%_42%)] via-[hsl(207_66%_34%)] to-[hsl(216_54%_14%)] px-6 py-14 text-white shadow-elegant sm:px-12 lg:px-16">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
                  Parlons de votre équipe.
                </h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
                  Une démonstration de 20 minutes suffit pour voir Maaleek Business avec vos propres couleurs.
                </p>
                <a
                  href={demoHref}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-accent/90"
                >
                  Demander une démo <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <ul className="space-y-3 text-white/85">
                <li>
                  <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15 transition-colors hover:bg-white/15">
                    <Mail className="h-5 w-5 text-accent" /> {site.contact.email}
                  </a>
                </li>
                {site.contact.phones.map((phone) => (
                  <li key={phone}>
                    <a href={telHref(phone)} className={cn("flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15 transition-colors hover:bg-white/15")}>
                      <Phone className="h-5 w-5 text-accent" /> {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default BusinessPage;
