import { site } from "@/config/site";

/** Carte publique renvoyée par l'API (GET /public/card/:code). */
export interface PublicCardCompany {
  name: string;
  slogan: string;
  logo: string | null;
  back_logo: string | null;
  primary_color: string;
  background_color: string;
  text_color: string;
  accent_color: string;
  template: "classic" | "minimal" | "executive" | "creative" | string;
  font: string;
  paper: string;
  logo_icon: string;
  logo_scale: number;
  logo_animation: string;
}

export interface PublicCard {
  code: string;
  full_name: string;
  job: string;
  phone: string;
  phone_href: string;
  second_phone: string;
  second_phone_href: string;
  email: string;
  address: string;
  website: string;
  linkedin: string;
  facebook: string;
  company: PublicCardCompany | null;
}

export type CardLookup =
  | { status: "found"; card: PublicCard }
  | { status: "missing" }
  | { status: "error" };

/** Récupère la carte liée au code de partage. « missing » : code inconnu ou carte non créée. */
export async function fetchPublicCard(code: string, signal?: AbortSignal): Promise<CardLookup> {
  try {
    const res = await fetch(`${site.apiUrl}/public/card/${encodeURIComponent(code)}`, { signal });
    if (res.status === 404) return { status: "missing" };
    if (!res.ok) return { status: "error" };
    const body = await res.json();
    return body?.content ? { status: "found", card: body.content as PublicCard } : { status: "missing" };
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
    return { status: "error" };
  }
}

const vEscape = (v: string) => v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const telOf = (href: string) => href.replace(/^tel:/, "");

/** Fiche contact (vCard 3.0) de la carte, à enregistrer dans le répertoire. */
export function buildVCard(card: PublicCard): string {
  const parts = card.full_name.trim().split(/\s+/);
  const first = parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1] : "";
  const org = card.company?.name ?? "";
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${vEscape(last)};${vEscape(first)};;;`,
    `FN:${vEscape(card.full_name || org)}`,
    org && `ORG:${vEscape(org)}`,
    card.job && `TITLE:${vEscape(card.job)}`,
    card.phone_href && `TEL;TYPE=WORK,VOICE,PREF:${telOf(card.phone_href)}`,
    card.second_phone_href && `TEL;TYPE=CELL,VOICE:${telOf(card.second_phone_href)}`,
    card.email && `EMAIL;TYPE=WORK:${card.email}`,
    card.website && `URL:${card.website}`,
    card.linkedin && `X-SOCIALPROFILE;TYPE=linkedin:${card.linkedin}`,
    card.facebook && `X-SOCIALPROFILE;TYPE=facebook:${card.facebook}`,
    card.address && `ADR;TYPE=WORK:;;${vEscape(card.address)};;;;`,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");
}

/** `https://www.site.ci/` → `site.ci` */
export const displayUrl = (v: string) =>
  v.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");
