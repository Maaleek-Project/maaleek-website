// Informations centrales du site : modifiez-les ici, elles sont reprises partout.
export const site = {
  name: "Maaleek",
  tagline: "Avec vous et partout ailleurs.",
  url: "https://maaleek.com",

  // API Maaleek (cartes partagées). Surchargeable au build avec VITE_API_URL.
  apiUrl: (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") || "https://api.maaleek.com",

  // Liens de téléchargement. Laissez appStore vide tant que l'app iOS n'est pas publiée :
  // le bouton affiche alors « Bientôt sur l'App Store » au lieu d'un lien mort.
  stores: {
    playStore: "https://play.google.com/store/apps/details?id=com.saush.maaleek",
    appStore: "",
  },

  // Adresse de l'espace entreprise (Maaleek Business). Vide : le lien n'est pas affiché.
  businessSpaceUrl: "",

  contact: {
    email: "maaleekapp@gmail.com",
    phones: ["+225 07 77 00 26 25", "+225 07 79 31 24 75"],
    city: "Abidjan, Côte d'Ivoire",
  },

  socials: {
    linkedin: "",
    instagram: "",
    facebook: "",
  },

  publisher: {
    company: "SAUSH SARL",
    city: "Abidjan, Côte d'Ivoire",
    // Renseignez ces champs pour les afficher dans les mentions légales
    rccm: "",
    director: "",
    host: "",
  },

  legalUpdatedAt: "19 octobre 2026",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
