export type Links = Record<string, string>;

export const PUBLIC_LINKS: Links = {
  Kubo: "/", "Ouvrir Kubo": "/dashboard", "Se connecter": "/login", "Commencer gratuitement": "/login",
  "Créer un compte": "/login", "Voir la documentation": "/docs", Documentation: "/docs", "Équipe": "/team",
  Support: "/help", "Contacter le support": "/help", CGU: "/legal", CGV: "/legal", "Confidentialité": "/legal",
  "Mentions légales": "/legal",
};

export const APP_LINKS: Links = {
  Overview: "/dashboard", Docs: "/dashboard/docs", Projects: "/dashboard/projects", Profil: "/dashboard/account",
  Teams: "/dashboard/teams", Offre: "/dashboard/billing", Webhooks: "/dashboard/webhooks",
  "+ Créer un projet": "/dashboard/new", "Choisir Basic": "/dashboard/billing",
};
