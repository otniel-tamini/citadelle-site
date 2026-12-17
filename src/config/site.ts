/**
 * config/site.ts
 *
 * Centralisation de toutes les informations de la marque Citadelle.
 * Modifier ce fichier suffit pour changer le nom, le slogan, les coordonnées, etc.
 * Les éléments marqués TODO doivent être complétés avant la mise en ligne.
 */

export const site = {
  // Identité de marque
  brand: {
    name: "Citadelle",
    parent: "Aurevia Group",
    parentSlogan: "La voie vers la prospérité.",
    fullSignature: "Citadelle · by Aurevia Group",
    mainSlogan: "Vos données, bien gardées.",
    subSlogan: "Open source, hébergé et sécurisé par des experts locaux.",
    secondarySlogans: [
      "Zéro licence. Zéro dépendance. 100 % contrôle.",
      "Vos données. Vos serveurs. Votre souveraineté.",
    ],
  },

  // Fondateur
  founder: {
    name: "Otniel TAMINI",
    title: "Ingénieur DevOps",
    certifications: ["AWS Cloud Practitioner"],
    location: "Ouagadougou, Burkina Faso",
    email: "otnieltamini@gmail.com",
    linkedin: "https://www.linkedin.com/in/otniel-tamini/",
    bio: `Ingénieur DevOps certifié AWS Cloud Practitioner basé à Ouagadougou.
Je déploie, personnalise et sécurise des solutions open source pour les entreprises,
les institutions, les écoles et les ONG du Burkina Faso.`,
  },

  // Contact
  contact: {
    whatsapp: "+226 64 45 85 14",
    whatsappLink: "https://wa.me/22664458514?text=Bonjour%2C%20je%20souhaite%20un%20devis%20Citadelle",
    email: "otnieltamini@gmail.com",
    city: "Ouagadougou",
    country: "Burkina Faso",
    // TODO: horaires d'ouverture à compléter
    hours: "Lun–Ven 8h–17h (à confirmer)",
    serviceZone:
      "Burkina Faso (Ouagadougou en priorité), intervention à distance partout.",
  },

  // SEO
  seo: {
    title: "Citadelle — Cloud privé, messagerie & sauvegardes open source au Burkina Faso",
    description:
      "Citadelle déploie et sécurise vos solutions open source au Burkina Faso : Nextcloud + OnlyOffice, messagerie professionnelle, sauvegardes, WordPress, GitLab, bases de données et Proxmox. Vos données restent sous votre contrôle.",
    keywords: [
      "hébergement Nextcloud Burkina Faso",
      "infogérance Ouagadougou",
      "sauvegarde serveur",
      "site WordPress sécurisé",
      "solutions open source entreprise Burkina",
      "sécurité informatique Ouagadougou",
    ],
    siteName: "Citadelle",
    url: "https://citadelle.bf", // TODO: domaine en production
    ogImage: "/og-image.jpg", // TODO: générer une image Open Graph
  },

  // Preuves rapides (hero) — TODO: remplacer par des valeurs réelles
  stats: [
    { label: "Années d'expérience", value: "TODO", suffix: "ans" },
    { label: "Déploiements", value: "TODO", suffix: "" },
    { label: "Disponibilité visée", value: "TODO", suffix: "%" },
  ],

  // Technologies (bandeau marquee)
  technologies: [
    "Nextcloud", "ownCloud", "OnlyOffice", "Mailcow", "Zimbra",
    "GLPI", "Odoo", "ERPNext", "Keycloak", "Wazuh",
    "Proxmox", "Docker", "Kubernetes", "WordPress", "Zabbix",
    "Grafana", "Restic", "Mattermost", "Nginx", "Linux",
  ],

  // Pourquoi l'open source — 3 cartes
  openSourceCards: [
    {
      title: "Souveraineté des données",
      description:
        "Vos données sont hébergées sur vos serveurs, chez vous ou dans un cloud privé que vous contrôlez. Aucun tiers n'y a accès.",
    },
    {
      title: "Coûts maîtrisés",
      description:
        "Pas de licence par utilisateur, pas de abonnement caché. Vous payez l'installation et la maintenance, pas le nombre de postes.",
    },
    {
      title: "Support local en français",
      description:
        "Un ingénieur DevOps basé à Ouagadougou vous conseille et intervient, en français, rapidement et en toute transparence.",
    },
  ],

  // Services — les 5 remparts (+ bonus)
  services: [
    {
      id: "cloud-prive",
      title: "Le cloud privé",
      subtitle: "Nextcloud + OnlyOffice",
      description:
        "Stockage, partage de fichiers et bureautique collaborative sur vos propres serveurs, accessibles depuis téléphone et ordinateur.",
      icon: "cloud",
      detail: {
        livrables: ["Instance Nextcloud configurée", "OnlyOffice (éditeurs de documents)", "Comptes utilisateurs et groupes", "Applications mobiles synchronisées"],
        duree: "1 à 2 semaines",
        prerequisites: ["Un serveur (VPS ou dédié) Debian/Ubuntu", "Un nom de domaine", "Accès administrateur"],
      },
    },
    {
      id: "sauvegardes",
      title: "Sauvegardes et supervision",
      subtitle: "Restic + Zabbix / Grafana",
      description:
        "Sauvegardes chiffrées régulières et surveillance 24/7 de vos serveurs : vous êtes alerté avant qu'un incident n'impacte vos activités.",
      icon: "shield-check",
      detail: {
        livrables: ["Plan de sauvegarde automatisé", "Chiffrement des sauvegardes", "Tableau de bord de supervision", "Alertes par e-mail"],
        duree: "1 semaine",
        prerequisites: ["Serveur cible accessible", "Espace de stockage dédié pour les sauvegardes"],
      },
    },
    {
      id: "wordpress",
      title: "Site WordPress sécurisé",
      subtitle: "Hébergé et maintenu",
      description:
        "Création de votre site vitrine ou institutionnel sous WordPress, durci contre les attaques, sauvegardé et mis à jour régulièrement.",
      icon: "layout",
      detail: {
        livrables: ["WordPress installé et durci", "Thème sur mesure ou adapté", "Formulaire de contact et mentions légales", "Sauvegardes automatiques"],
        duree: "2 à 4 semaines",
        prerequisites: ["Nom de domaine", "Hébergement ou serveur préparé", "Contenus (textes, images, logo)"],
      },
    },
    {
      id: "messagerie",
      title: "Messagerie professionnelle",
      subtitle: "@votre-entreprise.bf (Mailcow / Zimbra)",
      description:
        "Votre propre serveur de messagerie avec nom de domaine, boîtes mails, calendriers et contacts, sans dépendre d'une boîte américaine.",
      icon: "mail",
      detail: {
        livrables: ["Serveur de messagerie configuré", "Comptes e-mail @votre-domaine.bf", "Antispam et antivirus", "Accès webmail et IMAP/SMTP"],
        duree: "1 à 2 semaines",
        prerequisites: ["Nom de domaine avec accès aux enregistrements DNS", "Serveur dédié ou VPS"],
      },
    },
    {
      id: "glpi-odoo",
      title: "Helpdesk et ERP",
      subtitle: "GLPI ou Odoo / ERPNext",
      description:
        "Gestion de parc informatique et tickets (GLPI) ou gestion d'entreprise complète (Odoo, ERPNext), installés et formés à vos équipes.",
      icon: "kanban",
      detail: {
        livrables: ["Application installée et configurée", "Import des données existantes", "Formation des utilisateurs", "Guide d'administration"],
        duree: "3 à 6 semaines",
        prerequisites: ["Serveur dédié", "Cahier des charges des processus métiers"],
      },
    },
    {
      id: "audit",
      title: "Audit et sécurisation de serveurs",
      subtitle: "Bonus — carte large",
      description:
        "Audit de serveurs existants (PHP/Debian obsolètes, certificats expirés, durcissement), recommandations et mise en conformité de sécurité.",
      icon: "bug",
      detail: {
        livrables: ["Rapport d'audit détaillé", "Plan de durcissement", "Mise à jour des composants critiques", "Renouvellement des certificats TLS"],
        duree: "1 à 2 semaines",
        prerequisites: ["Accès SSH aux serveurs à auditer", "Inventaire des services exposés"],
      },
    },
  ],

  // Packs et tarifs
  packs: [
    {
      id: "essentiel",
      name: "Garde (Essentiel)",
      badge: null,
      price: "À partir de [TODO] FCFA / mois",
      period: "abonnement mensuel",
      summary: "Sauvegardes + supervision",
      description:
        "Surveillez vos serveurs et protégez vos données avec des sauvegardes automatisées et chiffrées.",
      includes: [
        "Supervision 24/7 de l'infrastructure",
        "Sauvegardes automatisées et chiffrées",
        "Alertes par e-mail en cas d'incident",
        "Rapport mensuel d'activité",
        "Support par e-mail (5 jours ouvrés)",
      ],
      cta: "Demander le pack Garde",
    },
    {
      id: "pro",
      name: "Forteresse (Pro)",
      badge: "Le plus choisi",
      price: "À partir de [TODO] FCFA / mois",
      period: "abonnement mensuel",
      summary: "Infrastructure sécurisée",
      description:
        "Cloud privé Nextcloud, messagerie professionnelle, sauvegardes et supervision : l'offre complète pour travailler en toute souveraineté.",
      includes: [
        "Cloud privé Nextcloud + OnlyOffice",
        "Messagerie @votre-domaine.bf",
        "Sauvegardes et supervision complètes",
        "Mises à jour de sécurité",
        "Support prioritaire par e-mail et téléphone",
      ],
      cta: "Demander le pack Forteresse",
    },
    {
      id: "sur-mesure",
      name: "Citadelle (Sur mesure)",
      badge: null,
      price: "Sur devis",
      period: "projet",
      summary: "ERP, SSO, migration complexe, administrations et ONG",
      description:
        "Solutions sur mesure pour les projets complexes : ERP, authentification unique (SSO), migration de données, marchés publics.",
      includes: [
        "Audit et conseil personnalisés",
        "Déploiement sur mesure (ERP, SSO, etc.)",
        "Migration de données existantes",
        "Formation des équipes",
        "Maintenance et évolution du contrat",
      ],
      cta: "Demander un devis sur mesure",
    },
  ],

  // Méthode de travail — 4 étapes
  methodSteps: [
    { step: 1, title: "Audit gratuit de vos besoins", description: "Nous analysons votre infrastructure actuelle et vos enjeux de sécurité et de souveraineté." },
    { step: 2, title: "Proposition et devis clair", description: "Un devis détaillé, sans surprise, avec les outils retenus et les délais." },
    { step: 3, title: "Déploiement et migration sans interruption", description: "Installation et migration de vos données en maintenant votre activité." },
    { step: 4, title: "Formation et maintenance", description: "Formation de vos équipes et maintenance continue pour garantir la pérennité." },
  ],

  // Expertise — compétences
  skills: [
    "Linux", "Docker", "Kubernetes", "Proxmox", "Nginx / Apache",
    "CI/CD", "Sécurité", "AWS",
  ],

  // Études de cas — vide par défaut, à remplir avec des cas réels uniquement
  caseStudies: [],

  // Témoignages — vide par défaut, à remplir avec des témoignages réels uniquement
  testimonials: [],

  // FAQ — 8 questions
  faq: [
    {
      q: "Combien de temps dure un déploiement ?",
      a: "Selon la solution : 1 semaine pour la sauvegarde/supervision, 2 à 4 semaines pour un site WordPress, et plus pour un ERP ou une migration complexe. Un planning précis est fourni avec le devis.",
    },
    {
      q: "Mes données sont-elles vraiment sécurisées ?",
      a: "Nous appliquons le durcissement de serveurs, le chiffrement des sauvegardes, les certificats TLS et la supervision. Aucune solution ne garantit une sécurité absolue à 100 %, mais nous réduisons drastiquement les risques.",
    },
    {
      q: "Que se passe-t-il en cas de panne ?",
      a: "La supervision détecte l'incident et nous en informe immédiatement. Selon le pack souscrit, nous intervenons pour restaurer le service dans les meilleurs délais.",
    },
    {
      q: "Puis-je migrer depuis Google Drive ou Dropbox ?",
      a: "Oui. Nous pouvons migrer vos fichiers, contacts et calendriers vers Nextcloud tout en préservant l'arborescence et les droits d'accès.",
    },
    {
      q: "Formez-vous mes équipes ?",
      a: "Oui. La formation des utilisateurs et des administrateurs est incluse dans chaque déploiement, avec un guide d'administration remis à la fin.",
    },
    {
      q: "Travaillez-vous avec les ONG et les administrations ?",
      a: "Oui. Nous accompagnons les écoles, ONG et administrations publiques avec des devis adaptés et des solutions souveraines, conformes aux attentes de la commande publique.",
    },
    {
      q: "Quels modes de paiement acceptez-vous ?",
      a: "Orange Money, Moov Money et virement bancaire. Le devis est gratuit et délivré sous 48 heures.",
    },
    {
      q: "Y a-t-il une durée d'engagement ?",
      a: "La maintenance peut être mensuelle sans engagement long. Les projets sur mesure font l'objet d'un contrat clair avec périmètre et délais définis.",
    },
  ],

  // Contact final
  finalCta: {
    title: "Prêt à mettre vos données à l'abri ?",
    subtitle: "Demandez un devis gratuit. Réponse sous 48 heures.",
  },

  // Pied de page
  footer: {
    quickLinks: [
      { label: "Solutions", href: "#solutions" },
      { label: "Accompagnement", href: "#services" },
      { label: "Méthode", href: "#methode" },
      { label: "Expertise", href: "#expertise" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    legal: [
      { label: "Mentions légales", href: "#mentions-legales" },
      { label: "Politique de confidentialité", href: "#confidentialite" },
    ],
  },
} as const;

export type SiteConfig = typeof site;
