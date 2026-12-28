import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Contact, Copy, Gift, Mail, Phone, RotateCw, Smartphone, UserPlus, Wallet } from "lucide-react";
import BusinessCardView from "@/components/card/BusinessCardView";
import { buildVCard, fetchPublicCard, type CardLookup } from "@/lib/public-card";
import StoreButtons from "@/components/StoreButtons";
import { site } from "@/config/site";
import { usePageMeta } from "@/hooks/use-page-meta";

// Même alphabet que l'API : pas de 0/O ni 1/I/L.
const CODE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
const ANDROID_PACKAGE = "com.saush.maaleek";

const isAndroid = () => /android/i.test(navigator.userAgent);

/**
 * Lien de partage de carte : https://maaleek.com/r/CODE
 *
 * - La carte (recto / verso) s'affiche directement, à la charte de l'entreprise du titulaire.
 * - Application installée : « Ouvrir dans Maaleek » ajoute directement la carte.
 * - Sinon : téléchargement, puis inscription avec le code → la carte est offerte
 *   automatiquement et le parrain gagne des cartes.
 */
const ReferralPage = () => {
  const { code: raw = "" } = useParams();
  const code = raw.trim().toUpperCase();
  const valid = CODE.test(code);
  const [copied, setCopied] = useState(false);
  const [lookup, setLookup] = useState<CardLookup | "loading">(valid ? "loading" : { status: "missing" });
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!valid) return;
    const ctrl = new AbortController();
    setLookup("loading");
    fetchPublicCard(code, ctrl.signal).then(setLookup).catch(() => undefined);
    return () => ctrl.abort();
  }, [code, valid]);

  const card = lookup !== "loading" && lookup.status === "found" ? lookup.card : null;

  usePageMeta({
    title: card ? `Carte de visite de ${card.full_name} · Maaleek` : "Une carte de visite vous attend · Maaleek",
    description: card
      ? `${card.full_name}${card.job ? `, ${card.job}` : ""}${card.company ? ` chez ${card.company.name}` : ""} vous partage sa carte de visite Maaleek.`
      : "Ouvrez Maaleek pour recevoir cette carte de visite, ou inscrivez-vous avec le code de parrainage.",
    path: `/r/${valid ? code : ""}`,
  });

  /** Enregistre la carte dans le répertoire du téléphone (fichier .vcf). */
  const saveContact = () => {
    if (!card) return;
    const blob = new Blob([buildVCard(card)], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${card.full_name.replace(/[^\p{L}\p{N} _-]/gu, "").trim() || "contact"}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Page personnelle : pas d'indexation.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const appLink = `maaleek://r/${code}`;
  // Android : ouvre l'app si elle est installée, sinon le Play Store.
  const openHref = isAndroid()
    ? `intent://r/${code}#Intent;scheme=maaleek;package=${ANDROID_PACKAGE};S.browser_fallback_url=${encodeURIComponent(site.stores.playStore)};end`
    : appLink;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible : le code reste lisible */
    }
  };

  if (!valid) {
    return (
      <section className="relative flex min-h-[80vh] items-center pt-[72px]">
        <div className="container-page text-center">
          <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Ce lien de partage n'est pas valide.</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Vérifiez le lien reçu par SMS ou demandez à votre contact de vous le renvoyer.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Découvrir Maaleek
          </Link>
        </div>
      </section>
    );
  }

  const steps = [
    { icon: Smartphone, title: "Téléchargez Maaleek", text: "Gratuit sur Google Play." },
    { icon: UserPlus, title: "Inscrivez-vous avec le code", text: `Saisissez ${code} dans « Code de parrainage ».` },
    { icon: Wallet, title: "La carte est dans votre réseau", text: "Elle est ajoutée automatiquement à votre inscription." },
  ];

  return (
    <section className="relative overflow-hidden pb-20 pt-[110px] sm:pt-[130px]">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />
      <div className="container-page relative mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <Gift className="h-4 w-4" /> Une carte de visite vous attend
        </span>
        <h1 className="mt-6 font-display text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
          {card ? (
            <>
              <span className="text-gradient">{card.full_name}</span> vous partage sa carte
            </>
          ) : (
            <>
              On vous a partagé une <span className="text-gradient">carte Maaleek</span>
            </>
          )}
        </h1>

        {lookup === "loading" && (
          <div className="mx-auto mt-10 aspect-[85/55] w-full max-w-xl animate-pulse rounded-2xl bg-muted" aria-label="Chargement de la carte" />
        )}

        {card && (
          <div className="mx-auto mt-10 w-full max-w-xl">
            {/* Toucher la carte la retourne ; les liens (téléphone, email, site…) restent cliquables. */}
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => {
                if (!(e.target as HTMLElement).closest("a")) setFlipped((f) => !f);
              }}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
                e.preventDefault();
                setFlipped((f) => !f);
              }}
              className="block w-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              aria-label={flipped ? "Voir le recto de la carte" : "Voir le verso de la carte"}
            >
              <BusinessCardView card={card} flipped={flipped} />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Face de la carte">
              {[
                { label: "Recto", back: false },
                { label: "Verso", back: true },
              ].map(({ label, back }) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={flipped === back}
                  onClick={() => setFlipped(back)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    flipped === back ? "bg-ink text-white" : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
              <span className="ml-2 hidden items-center gap-1 text-xs text-muted-foreground sm:inline-flex">
                <RotateCw className="h-3.5 w-3.5" /> ou touchez la carte
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {card.phone_href && (
                <a href={card.phone_href} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
                  <Phone className="h-4 w-4" /> Appeler
                </a>
              )}
              {card.email && (
                <a href={`mailto:${card.email}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
                  <Mail className="h-4 w-4" /> Écrire
                </a>
              )}
              <button type="button" onClick={saveContact} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
                <Contact className="h-4 w-4" /> Enregistrer le contact
              </button>
            </div>
          </div>
        )}

        <p className="mx-auto mt-10 max-w-lg text-muted-foreground sm:text-lg">
          {card
            ? "Gardez cette carte dans Maaleek : elle se met à jour toute seule quand ses coordonnées changent."
            : "Vous avez déjà l'application ? Ouvrez-la : la carte rejoint votre réseau en un geste."}
        </p>

        <a
          href={openHref}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white shadow-large transition-colors hover:bg-primary"
        >
          <Smartphone className="h-5 w-5" /> Ouvrir dans Maaleek
        </a>

        <div className="mx-auto mt-12 max-w-md rounded-3xl border border-border bg-card p-6 shadow-soft">
          <p className="text-sm font-medium text-muted-foreground">Pas encore sur Maaleek ? Votre code de parrainage</p>
          <button
            type="button"
            onClick={copy}
            className="mt-3 inline-flex items-center gap-3 rounded-2xl bg-muted px-6 py-3 font-display text-3xl font-extrabold tracking-[0.35em] text-foreground transition-colors hover:bg-muted/70"
            aria-label="Copier le code de parrainage"
          >
            {code}
            {copied ? <Check className="h-5 w-5 text-accent" /> : <Copy className="h-5 w-5 text-muted-foreground" />}
          </button>
          <p className="mt-2 h-5 text-xs text-muted-foreground">{copied ? "Code copié" : "Touchez pour copier"}</p>
          <StoreButtons className="mt-4 justify-center" />
        </div>

        <ol className="mt-12 grid gap-4 text-left sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Étape {i + 1}</span>
              </div>
              <p className="mt-3 font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ReferralPage;
