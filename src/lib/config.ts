export const siteConfig = {
  name: "Bahia Bekkouch",
  title: "Interprétariat Arabe-Français & Démarches Administratives et Juridiques",
  subtitle:
    "Interprète bilingue maîtrisant tous les dialectes arabes, j'accompagne les particuliers et les professionnels dans la traduction de leurs échanges et la gestion de leurs dossiers officiels.",
  email: "bahiabekkouch@gmail.com",
  phone: "06 25 82 54 66",
  phoneHref: "tel:+33625825466",
  calCom: {
    short: process.env.NEXT_PUBLIC_CAL_COM_SHORT_URL ?? "",
    long: process.env.NEXT_PUBLIC_CAL_COM_LONG_URL ?? "",
  },
} as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#rendez-vous", label: "Rendez-vous" },
  { href: "#contact", label: "Contact" },
] as const;

export const services = [
  {
    id: "interpretariat",
    featured: true,
    title: "Interprétariat & accompagnement",
    description:
      "Service phare — interprétation professionnelle en arabe (tous dialectes) et accompagnement lors de vos rendez-vous officiels.",
    items: [
      "Interprète de langue arabe, tous dialectes",
      "Accompagnement et traduction lors de rendez-vous officiels",
    ],
  },
  {
    id: "demarches",
    featured: false,
    title: "Démarches administratives & titres de séjour",
    description:
      "Constitution de dossiers et accompagnement complet pour toutes vos démarches administratives.",
    items: [
      "Aide et recours pour les démarches de titre de séjour",
      "Constitution des dossiers de demande de nationalité / naturalisation",
      "Démarches Ameli (Assurance Maladie)",
      "Démarches CAF",
      "Déclarations administratives diverses",
      "Accompagnement complet, tous types de démarches",
    ],
  },
  {
    id: "droits-etrangers",
    featured: false,
    title: "Assistance Droits des Étrangers & Social",
    description:
      "Accompagnement et orientation dans les démarches liées aux droits des étrangers et au social.",
    items: [
      "Accompagnement complet pour les demandes d'asile",
      "Assistance et orientation pour les dépôts de plainte en relation avec les autorités",
    ],
  },
] as const;
