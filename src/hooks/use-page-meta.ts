import { useEffect } from "react";
import { site } from "@/config/site";

const setMeta = (selector: string, attr: "content" | "href", value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/**
 * Titre, description et URL canonique propres à chaque page
 * (l'application est une SPA : sans cela toutes les pages partagent ceux d'index.html).
 */
export const usePageMeta = ({ title, description, path }: { title: string; description: string; path: string }) => {
  useEffect(() => {
    const url = `${site.url}${path}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path]);
};
