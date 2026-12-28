import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Bell, Building2, ScanLine, Smartphone } from "lucide-react";
import StoreButtons from "@/components/StoreButtons";
import { site } from "@/config/site";
import { usePageMeta } from "@/hooks/use-page-meta";

// QR d'entreprise émis par Maaleek : <identifiant>.<signature de 16 caractères>.
const TOKEN = /^[A-Za-z0-9-]{8,64}\.[A-Za-z0-9_-]{16}$/;
const ANDROID_PACKAGE = "com.saush.maaleek";

const isAndroid = () => /android/i.test(navigator.userAgent);

/**
 * QR code d'entreprise scanné avec l'appareil photo : https://maaleek.com/c/<id>.<signature>
 *
 * - Application installée : le lien l'ouvre et l'abonnement à l'entreprise est immédiat.
 * - Sinon : téléchargement, puis scan du QR depuis l'application.
 */
const CompanyQrPage = () => {
  const { token = "" } = useParams();
  const valid = TOKEN.test(token);

  usePageMeta({
    title: "Suivez cette entreprise sur Maaleek",
    description: "Ouvrez Maaleek pour suivre cette entreprise et recevoir ses actualités.",
    path: "/c/",
  });

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const link = `${window.location.origin}/c/${token}`;
  // Android : ouvre l'app (lien https vérifié) si elle est installée, sinon le Play Store.
  const openHref = isAndroid()
    ? `intent://${window.location.host}/c/${token}#Intent;scheme=https;package=${ANDROID_PACKAGE};S.browser_fallback_url=${encodeURIComponent(site.stores.playStore)};end`
    : link;

  if (!valid) {
    return (
      <section className="relative flex min-h-[80vh] items-center pt-[72px]">
        <div className="container-page text-center">
          <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Ce QR code n'est pas reconnu.</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Il n'a pas été émis par Maaleek ou n'est plus à jour. Demandez à l'entreprise son QR code actuel.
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
    { icon: ScanLine, title: "Scannez à nouveau", text: "Depuis l'onglet Scanner de l'application." },
    { icon: Bell, title: "Suivez l'entreprise", text: "Ses actualités arrivent dans votre fil." },
  ];

  return (
    <section className="relative overflow-hidden pb-20 pt-[110px] sm:pt-[130px]">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />
      <div className="container-page relative mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <Building2 className="h-4 w-4" /> QR code d'entreprise vérifié
        </span>
        <h1 className="mt-6 font-display text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
          Suivez cette entreprise sur <span className="text-gradient">Maaleek</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground sm:text-lg">
          Vous avez déjà l'application ? Ouvrez-la : l'abonnement se fait en un geste.
        </p>

        <a
          href={openHref}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white shadow-large transition-colors hover:bg-primary"
        >
          <Smartphone className="h-5 w-5" /> Ouvrir dans Maaleek
        </a>

        <div className="mx-auto mt-12 max-w-md rounded-3xl border border-border bg-card p-6 shadow-soft">
          <p className="text-sm font-medium text-muted-foreground">Pas encore sur Maaleek ?</p>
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

export default CompanyQrPage;
