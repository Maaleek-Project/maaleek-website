import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Remonte en haut de page à chaque navigation, ou vers l'ancre demandée.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
};

const SiteLayout = () => (
  <div className="flex min-h-screen flex-col">
    <ScrollManager />
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
    >
      Aller au contenu
    </a>
    <Header />
    <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default SiteLayout;
