import {
  Currency,
  OrderStatus,
  PaymentMethod,
  PortfolioProject,
  ServiceAddon,
  ServiceCategory,
  ServiceOffer,
} from './types';

export const ADMIN_EMAIL = 'haidalamwalogo3@gmail.com';
export const BRAND_SLOGAN = 'Innover · Créer · Réussir';
export const BRAND_PHONES = ['07-16-62-22-49', '05-01-04-05-03'];
export const SECRETARY_PHONE = '07-13-34-13-70';
export const BRAND_LOGO = '/assets/haida-vsl-logo.png';
export const BRAND_POSTER = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.25.31_0c60ea85.jpeg';
export const TEAM_PHOTO = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_11.47.06_5e35e792.jpeg';
export const TEAM_ACTION_PHOTO = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_11.47.06__1__c07458ae.jpeg';
export const WEB_POSTER = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_11.55.41_fc603cba.jpeg';
export const CLIP_MONITOR_PHOTO = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.09.36_900420b8.jpeg';
export const AFFICHE_POSTER = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.09.36__1__20c0d467.jpeg';
export const TIKTOK_POSTER = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.58.52_604618d3.jpeg';
export const FACEBOOK_POSTER = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.58.51__1__a27ab82f.jpeg';
export const YOUTUBE_POSTER = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.58.51_0d50eea4.jpeg';
export const FEATURE_PORTRAIT_PHOTO = '/assets/aistudio/WhatsApp_Image_2026-12-23_at_15.13.14_1947c29e.jpeg';

export const HERO_IMAGE = '/src/assets/images/hero_haida_studio_1798022694891.jpg';

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  monetisation: 'Monétisation',
  affiches: 'Affiches & cartes',
  reseaux: 'Réseaux sociaux',
  web: 'Sites web',
  video: 'Montage vidéo & photo',
  clips: 'Tournage de clips',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  in_production: 'En production',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  card: 'Carte bancaire',
  mobile_money: 'Mobile Money',
  bank_transfer: 'Virement bancaire',
};

export type MobileOperatorId = 'wave' | 'orange_money' | 'mtn_money';

export const MOBILE_OPERATORS: {
  id: MobileOperatorId;
  label: string;
  prefix: string;
  activeClass: string;
}[] = [
  {
    id: 'wave',
    label: 'Wave',
    prefix: 'WAVE',
    activeClass: 'border-[#0B43CC] bg-[#1D8CE0] text-white',
  },
  {
    id: 'orange_money',
    label: 'Orange Money',
    prefix: 'ORANGE',
    activeClass: 'border-[#EA6A0A] bg-[#F27D16] text-white',
  },
  {
    id: 'mtn_money',
    label: 'MTN Money',
    prefix: 'MTN',
    activeClass: 'border-[#D9AD00] bg-[#F7C600] text-[#061A5E]',
  },
];

export function formatPaymentLabel(method: PaymentMethod, paymentRef: string): string {
  const upper = (paymentRef || '').toUpperCase();
  if (upper.startsWith('WAVE')) return 'Wave';
  if (upper.startsWith('ORANGE')) return 'Orange Money';
  if (upper.startsWith('MTN')) return 'MTN Money';
  return PAYMENT_METHOD_LABELS[method] || 'Mobile Money';
}

export const SERVICES: ServiceOffer[] = [
  {
    id: 'tiktok-monetise',
    index: '01',
    category: 'monetisation',
    title: 'Comptes monétisés TikTok, Facebook & YouTube',
    shortTitle: 'Comptes monétisés',
    summary:
      'Création, vérification d’éligibilité et configuration complète des programmes de monétisation pour encaisser vos revenus en toute conformité.',
    deliverables: [
      'Paramétrage TikTok Creativity, Meta & YouTube Partner',
      'Configuration fiscale et moyen de versement',
      'Optimisation profil, sécurité et niche éditoriale',
      'Guide de démarrage et 30 jours de suivi',
    ],
    turnaround: '5 à 10 jours',
    priceEur: 8,
    priceXof: 5000,
    maxPriceEur: 23,
    maxPriceXof: 15000,
    tiers: [
      {
        id: '1-compte',
        label: '1 compte (TikTok, FB ou YT)',
        description: 'Création compte pro & configuration monétisation',
        priceEur: 8,
        priceXof: 5000,
      },
      {
        id: '2-comptes',
        label: '2 comptes au choix',
        description: 'Deux plateformes paramétrées et sécurisées',
        priceEur: 15,
        priceXof: 10000,
      },
      {
        id: '3-comptes',
        label: 'Pack complet (3 comptes)',
        description: 'TikTok + Facebook + YouTube avec suivi',
        priceEur: 23,
        priceXof: 15000,
      },
    ],
    imageUrl: '/src/assets/images/work_monetization_1798022695212.jpg',
    featured: true,
  },
  {
    id: 'affiches-pub',
    index: '02',
    category: 'affiches',
    title: 'Affiches publicitaires & cartes de visite',
    shortTitle: 'Affiches & cartes',
    summary:
      'Flyers de campagne, affiches événementielles, cartes de visite recto-verso et miniatures conçus pour valoriser votre image.',
    deliverables: [
      'Pack de 5 visuels déclinés (feed, story, print)',
      'Cartes de visite recto-verso prêtes à imprimer',
      'Direction typographique et palette cohérente',
      '2 séries de retouches incluses',
    ],
    turnaround: '3 à 5 jours',
    priceEur: 30,
    priceXof: 20000,
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.09.36__1__20c0d467.jpeg',
  },
  {
    id: 'gestion-reseaux',
    index: '03',
    category: 'reseaux',
    title: 'Gestion des réseaux sociaux & pages Facebook',
    shortTitle: 'Réseaux sociaux & FB',
    summary:
      'Création et optimisation de page Facebook professionnelle, gestion éditoriale mensuelle, publicités ciblées et accompagnement à la monétisation.',
    deliverables: [
      'Création & optimisation de votre page Facebook',
      '16 publications stratégiques par mois',
      'Publicités ciblées & modération des messages',
      'Accompagnement à la monétisation & bilan mensuel',
    ],
    turnaround: 'Forfait mensuel',
    priceEur: 115,
    priceXof: 75000,
    imageUrl: '/src/assets/images/work_ad_poster_1798022695222.jpg',
  },
  {
    id: 'site-web-pro',
    index: '04',
    category: 'web',
    title: 'Applications mobiles & sites web professionnels',
    shortTitle: 'Apps & Sites web',
    summary:
      'Applications mobiles, sites vitrines, boutiques en ligne et pages VSL rapides, adaptatifs et pensés pour développer votre business.',
    deliverables: [
      'Design sur mesure mobile, tablette et ordinateur',
      'Application mobile ou site vitrine/e-commerce',
      'Formulaire de contact, devis ou commande en ligne',
      'Mise en ligne et accompagnement de prise en main',
    ],
    turnaround: '10 à 18 jours',
    priceEur: 30,
    priceXof: 20000,
    maxPriceEur: 76,
    maxPriceXof: 50000,
    tiers: [
      {
        id: 'site-vitrine',
        label: 'Site vitrine simple',
        description: 'Présentation professionnelle & contact',
        priceEur: 30,
        priceXof: 20000,
      },
      {
        id: 'site-pro',
        label: 'Site pro ou e-commerce',
        description: 'Catalogue, boutique ou prise de commande',
        priceEur: 53,
        priceXof: 35000,
      },
      {
        id: 'app-mobile-complet',
        label: 'App mobile & site complet',
        description: 'Solution web et mobile sur mesure',
        priceEur: 76,
        priceXof: 50000,
      },
    ],
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_11.55.41_fc603cba.jpeg',
    featured: true,
  },
  {
    id: 'montage-video-photo',
    index: '05',
    category: 'video',
    title: 'Montage vidéo & retouche photo',
    shortTitle: 'Montage vidéo & photo',
    summary:
      'Montage dynamique pour Reels, TikTok, Shorts et YouTube, étalonnage couleur cinéma et retouche photo studio haute précision.',
    deliverables: [
      'Pack 4 vidéos courtes ou 1 vidéo longue 4K',
      'Sous-titres dynamiques, habillage et sound design',
      'Étalonnage couleur calibré et retouche photo',
      'Export optimisé pour chaque plateforme',
    ],
    turnaround: '3 à 6 jours',
    priceEur: 53,
    priceXof: 35000,
    imageUrl: '/src/assets/images/work_video_editing_1798022696293.jpg',
  },
  {
    id: 'tournage-clip',
    index: '06',
    category: 'clips',
    title: 'Tournage de clips & production visuelle',
    shortTitle: 'Tournage de clips',
    summary:
      'Réalisation complète de clips musicaux, spots publicitaires et films de marque avec équipe technique, éclairage cinéma et post-production.',
    deliverables: [
      'Scénario, repérage et direction artistique',
      'Captation caméra cinéma 4K et éclairage plateau',
      'Montage, étalonnage et mixage final',
      'Teasers verticaux pour lancement réseaux',
    ],
    turnaround: '7 à 21 jours',
    priceEur: 305,
    priceXof: 200000,
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.09.36_900420b8.jpeg',
    featured: true,
  },
  {
    id: 'shooting-photo',
    index: '07',
    category: 'video',
    title: 'Shooting photo professionnel',
    shortTitle: 'Shooting photo',
    summary:
      'Séances photo en studio ou en extérieur pour particuliers, artistes, marques, boutiques et événements, avec retouche haute qualité prête à publier.',
    deliverables: [
      'Direction de pose et éclairage studio professionnel',
      'Retouche couleur, lumière et peau naturelle',
      'Photos haute définition prêtes pour réseaux et print',
      'Galerie numérique livrée rapidement',
    ],
    turnaround: '2 à 5 jours',
    priceEur: 23,
    priceXof: 15000,
    maxPriceEur: 115,
    maxPriceXof: 75000,
    tiers: [
      {
        id: 'shooting-solo',
        label: 'Shooting individuel',
        description: 'Portrait studio ou extérieur + 10 photos retouchées',
        priceEur: 23,
        priceXof: 15000,
      },
      {
        id: 'shooting-marque',
        label: 'Shooting marque / produit',
        description: 'Produits, boutique ou mode + 20 photos pro',
        priceEur: 53,
        priceXof: 35000,
      },
      {
        id: 'shooting-event',
        label: 'Couverture événement',
        description: 'Mariage, cérémonie ou soirée + galerie complète',
        priceEur: 115,
        priceXof: 75000,
      },
    ],
    imageUrl: '/src/assets/images/service_shooting_photo_1798037543679.jpg',
    featured: true,
  },
  {
    id: 'pub-radio',
    index: '08',
    category: 'reseaux',
    title: 'Publicité radio & diffusion sur stations à forte audience',
    shortTitle: 'Publicité radio',
    summary:
      'Faites entendre votre marque à grande échelle : nous vous recommandons les stations radio à forte audience adaptées à votre cible et nous nous occupons de votre spot publicitaire.',
    deliverables: [
      'Recommandation de stations radio à forte audience',
      'Rédaction du script & enregistrement du spot audio',
      'Conseils sur les créneaux horaires les plus écoutés',
      'Accompagnement pour la mise en diffusion radio',
    ],
    turnaround: '3 à 7 jours',
    priceEur: 38,
    priceXof: 25000,
    maxPriceEur: 115,
    maxPriceXof: 75000,
    tiers: [
      {
        id: 'spot-radio',
        label: 'Spot + orientation station',
        description: 'Script, audio pro & liste stations recommandées',
        priceEur: 38,
        priceXof: 25000,
      },
      {
        id: 'campagne-station',
        label: 'Pack 1 station forte audience',
        description: 'Spot audio + accompagnement de diffusion ciblée',
        priceEur: 76,
        priceXof: 50000,
      },
      {
        id: 'multi-stations',
        label: 'Pack multi-stations',
        description: 'Plan de diffusion sur plusieurs radios locales',
        priceEur: 115,
        priceXof: 75000,
      },
    ],
    imageUrl: '/src/assets/images/service_radio_pub_1798032250084.jpg',
    featured: true,
  },
  {
    id: 'pub-pages',
    index: '09',
    category: 'reseaux',
    title: 'Publicité & promotion sur nos pages',
    shortTitle: 'Publicité sur nos pages',
    summary:
      'Boostez votre visibilité en diffusant vos produits, boutiques, services ou événements directement sur nos pages Facebook, TikTok et YouTube à forte audience.',
    deliverables: [
      'Diffusion de votre affiche ou vidéo sur nos pages actives',
      'Rédaction d’un texte accrocheur avec vos contacts',
      'Redirection directe des clients vers votre WhatsApp',
      'Partage en story et suivi des retours de la campagne',
    ],
    turnaround: '24 h à 72 h',
    priceEur: 15,
    priceXof: 10000,
    maxPriceEur: 76,
    maxPriceXof: 50000,
    tiers: [
      {
        id: 'pub-1-page',
        label: '1 publication (1 page)',
        description: 'Facebook, TikTok ou YouTube avec vos contacts',
        priceEur: 15,
        priceXof: 10000,
      },
      {
        id: 'pub-3-pages',
        label: 'Pack 3 pages (FB + TikTok + YT)',
        description: 'Diffusion croisée + partage en story',
        priceEur: 38,
        priceXof: 25000,
      },
      {
        id: 'pub-boost-7j',
        label: 'Campagne visibilité 7 jours',
        description: 'Multi-publications + mise en avant prioritaire',
        priceEur: 76,
        priceXof: 50000,
      },
    ],
    imageUrl: '/src/assets/images/service_pub_pages_clean_1798036245030.jpg',
    featured: true,
  },
  {
    id: 'formation-ia',
    index: '10',
    category: 'reseaux',
    title: 'Formation en intelligence artificielle (IA) pour entreprises',
    shortTitle: 'Formation IA entreprise',
    summary:
      'Formez vos équipes aux outils d’intelligence artificielle pour automatiser les tâches répétitives, créer vos contenus plus vite, améliorer votre service client et augmenter votre productivité.',
    deliverables: [
      'Initiation pratique adaptée à votre secteur d’activité',
      'Création de textes, visuels et campagnes assistée par IA',
      'Méthodes pour gagner du temps sur la gestion quotidienne',
      'Support pratique remis aux participants & suivi post-formation',
    ],
    turnaround: '1 à 3 jours (sur site ou en ligne)',
    priceEur: 76,
    priceXof: 50000,
    maxPriceEur: 381,
    maxPriceXof: 250000,
    tiers: [
      {
        id: 'ia-atelier',
        label: 'Atelier découverte (1 jour)',
        description: 'Prise en main des outils IA pour votre équipe',
        priceEur: 76,
        priceXof: 50000,
      },
      {
        id: 'ia-equipe',
        label: 'Formation équipe (2 jours)',
        description: 'Vente, marketing, contenu & bureautique IA',
        priceEur: 183,
        priceXof: 120000,
      },
      {
        id: 'ia-sur-mesure',
        label: 'Programme sur mesure',
        description: 'Formation complète & automatisation métier',
        priceEur: 381,
        priceXof: 250000,
      },
    ],
    imageUrl: '/src/assets/images/service_formation_ia_1798038546954.jpg',
    featured: true,
  },
  {
    id: 'strategie-marketing',
    index: '11',
    category: 'reseaux',
    title: 'Stratégie marketing & croissance digitale',
    shortTitle: 'Stratégie marketing',
    summary:
      'Construisez un plan d’action clair pour attirer plus de clients, mieux positionner votre marque, structurer vos offres et multiplier vos ventes sur le terrain comme en ligne.',
    deliverables: [
      'Analyse de votre marché, de votre cible et de vos concurrents',
      'Positionnement de marque et calendrier d’actions concret',
      'Stratégie d’acquisition clients (réseaux, WhatsApp & radio)',
      'Suivi des résultats et recommandations d’optimisation',
    ],
    turnaround: '5 à 10 jours',
    priceEur: 38,
    priceXof: 25000,
    maxPriceEur: 229,
    maxPriceXof: 150000,
    tiers: [
      {
        id: 'audit-marketing',
        label: 'Audit & diagnostic',
        description: 'Analyse de votre marque + plan d’action prioritaire',
        priceEur: 38,
        priceXof: 25000,
      },
      {
        id: 'plan-marketing-30j',
        label: 'Plan marketing 30 jours',
        description: 'Stratégie de contenu, offres & acquisition clients',
        priceEur: 99,
        priceXof: 65000,
      },
      {
        id: 'accompagnement-croissance',
        label: 'Accompagnement complet',
        description: 'Stratégie globale, ventes & suivi mensuel',
        priceEur: 229,
        priceXof: 150000,
      },
    ],
    imageUrl: '/src/assets/images/service_strategie_marketing_1798039097287.jpg',
    featured: true,
  },
  {
    id: 'decor-evenement',
    index: '12',
    category: 'clips',
    title: 'Décoration & scénographie d’événements',
    shortTitle: 'Décor événementiel',
    summary:
      'Nous concevons et installons des décors sur mesure pour tous vos événements : mariages, anniversaires, baptêmes, conférences, concerts, galas et cérémonies professionnelles.',
    deliverables: [
      'Scénographie personnalisée selon votre thème et vos couleurs',
      'Habillage de salle, arches florales, tables et espace photo',
      'Mise en scène, podium et éclairage d’ambiance professionnel',
      'Installation complète par notre équipe et démontage soigné',
    ],
    turnaround: 'Sur réservation (devis rapide)',
    priceEur: 115,
    priceXof: 75000,
    maxPriceEur: 686,
    maxPriceXof: 450000,
    tiers: [
      {
        id: 'decor-prive',
        label: 'Anniversaire & baptême',
        description: 'Arche, ballons ou fleurs, éclairage & coin photo',
        priceEur: 115,
        priceXof: 75000,
      },
      {
        id: 'decor-mariage-conf',
        label: 'Mariage & conférence',
        description: 'Décor de salle complet, tables, scène & habillage',
        priceEur: 305,
        priceXof: 200000,
      },
      {
        id: 'decor-concert-gala',
        label: 'Concert, gala & grand event',
        description: 'Scénographie sur mesure, lumières & podium',
        priceEur: 686,
        priceXof: 450000,
      },
    ],
    imageUrl: '/src/assets/images/service_decor_evenement_1798039372506.jpg',
    featured: true,
  },
  {
    id: 'animation-ceremonie',
    index: '13',
    category: 'clips',
    title: 'Animation de cérémonies & événements',
    shortTitle: 'Animation cérémonies',
    summary:
      'Maîtres de cérémonie et animateurs professionnels pour dynamiser tous vos rendez-vous : événements artistiques, mariages, conférences, animations sportives, galas et cérémonies officielles.',
    deliverables: [
      'Animation micro dynamique adaptée à votre public et votre protocole',
      'Préparation du conducteur et coordination des temps forts',
      'Interaction fluide avec les invités, artistes et intervenants',
      'Tenue professionnelle et présence scénique soignée',
    ],
    turnaround: 'Sur réservation (devis rapide)',
    priceEur: 76,
    priceXof: 50000,
    maxPriceEur: 381,
    maxPriceXof: 250000,
    tiers: [
      {
        id: 'anim-privee',
        label: 'Fête privée & baptême',
        description: 'Anniversaire, baptême ou réception conviviale',
        priceEur: 76,
        priceXof: 50000,
      },
      {
        id: 'anim-mariage-conf',
        label: 'Mariage, art & conférence',
        description: 'Mariage, événement artistique, séminaire ou panel',
        priceEur: 183,
        priceXof: 120000,
      },
      {
        id: 'anim-sport-gala',
        label: 'Sport, gala & grand public',
        description: 'Animation sportive, concert, festival ou tournée',
        priceEur: 381,
        priceXof: 250000,
      },
    ],
    imageUrl: '/src/assets/images/service_animation_ceremonie_1798366268254.jpg',
    featured: true,
  },
];

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: 'express-48h',
    label: 'Livraison prioritaire (48 h)',
    priceEur: 23,
    priceXof: 15000,
  },
  {
    id: 'pack-miniatures',
    label: 'Pack 5 miniatures haute conversion',
    priceEur: 15,
    priceXof: 10000,
  },
  {
    id: 'revisions-illimitees',
    label: 'Révisions étendues (jusqu’à 5 tours)',
    priceEur: 15,
    priceXof: 10000,
  },
  {
    id: 'audit-strategie',
    label: 'Audit de croissance & plan 90 jours',
    priceEur: 30,
    priceXof: 20000,
  },
];

export const BUNDLED_PORTFOLIO: PortfolioProject[] = [
  {
    id: 'haida-studio-montage-production',
    title: 'Studio de montage & post-production 4K — HAÏDA VSL',
    category: 'video',
    client: 'HAÏDA VSL Studio',
    year: '2026',
    summary:
      'Plateau équipé caméra cinéma et station d’étalonnage double écran pour le montage dynamique de vos clips, spots publicitaires, Reels et documentaires.',
    outcome: 'Rendu cinéma 4K calibré et livrables multi-formats',
    deliverables: [
      'Montage vidéo rythmé & sous-titres',
      'Étalonnage couleur professionnel',
      'Exports optimisés YouTube, TikTok & Reels',
    ],
    imageUrl: '/src/assets/images/hero_haida_studio_1798022694891.jpg',
    imageFit: 'cover',
    featured: true,
    isBundled: true,
  },
  {
    id: 'exemple-affiche-evenement',
    title: 'Affiche événementielle & concert (modèle personnalisable)',
    category: 'affiches',
    client: 'Modèle HAÏDA VSL',
    year: '2026',
    summary:
      'Exemple d’affiche grand format pour concerts, festivals, conférences et soirées, déclinable aux couleurs, dates et visuels de votre événement.',
    outcome: 'Format affiche A3/A2 et version verticale réseaux sociaux',
    deliverables: [
      'Fichier HD prêt pour impression',
      'Déclinaison story & feed réseaux',
      'Personnalisation texte, logo & dates',
    ],
    imageUrl: '/src/assets/images/exemple_affiche_event_1798028537883.jpg',
    imageFit: 'contain',
    featured: true,
    isBundled: true,
  },
  {
    id: 'exemple-affiche-produit-luxe',
    title: 'Affiche publicitaire produit & marque (modèle personnalisable)',
    category: 'affiches',
    client: 'Modèle HAÏDA VSL',
    year: '2026',
    summary:
      'Exemple d’affiche élégante bleu royal et doré pour la mise en valeur de parfums, cosmétiques, vêtements ou produits premium en boutique et en ligne.',
    outcome: 'Rendu studio haute définition prêt pour vitrine et affichage',
    deliverables: [
      'Visuel produit retouché et mis en scène',
      'Typographie et hiérarchie premium',
      'Export impression CMJN et web RVB',
    ],
    imageUrl: '/src/assets/images/exemple_affiche_produit_1798028536836.jpg',
    imageFit: 'contain',
    featured: true,
    isBundled: true,
  },
  {
    id: 'exemple-carte-visite-luxe',
    title: 'Carte de visite premium bleu nuit & dorure (modèle)',
    category: 'affiches',
    client: 'Modèle HAÏDA VSL',
    year: '2026',
    summary:
      'Exemple de carte de visite recto-verso haut de gamme avec motifs géométriques dorés et tranches épaisses pour dirigeants, cabinets et agences.',
    outcome: 'Gabarit 85 × 55 mm avec traits de coupe et fonds perdus',
    deliverables: [
      'Design recto-verso personnalisé',
      'Finition dorure / vernis sélectif préparée',
      'PDF haute résolution prêt imprimeur',
    ],
    imageUrl: '/src/assets/images/exemple_carte_haida_bleu_1798028539009.jpg',
    imageFit: 'cover',
    featured: true,
    isBundled: true,
  },
  {
    id: 'exemple-carte-visite-corporate',
    title: 'Carte de visite corporate bleu & orange (modèle)',
    category: 'affiches',
    client: 'Modèle HAÏDA VSL',
    year: '2026',
    summary:
      'Exemple de carte de visite épurée sur fond blanc avec touches géométriques bleu nuit et orange, idéale pour entreprises, prestataires et équipes commerciales.',
    outcome: 'Lisibilité immédiate et déclinaison facile pour toute l’équipe',
    deliverables: [
      'Maquette recto-verso harmonisée à la charte',
      'Intégration logo, coordonnées et QR code',
      'Fichiers prêts à imprimer (300 DPI)',
    ],
    imageUrl: '/src/assets/images/exemple_carte_corporate_1798028539077.jpg',
    imageFit: 'cover',
    featured: true,
    isBundled: true,
  },
  {
    id: 'maison-verneuil-web',
    title: 'Site vitrine & réservation — Studio Verneuil',
    category: 'web',
    client: 'Studio Verneuil',
    year: '2025',
    summary:
      'Refonte complète du site web architectural avec catalogue filtrable, temps de chargement inférieur à une seconde et tunnel de prise de brief.',
    outcome: '+115 % de demandes de devis qualifiées en 4 mois',
    deliverables: ['Site responsive sur mesure', 'Catalogue projets interactif', 'Optimisation SEO technique'],
    imageUrl: '/src/assets/images/work_web_design_1798022698126.jpg',
    featured: true,
    isBundled: true,
  },
  {
    id: 'nocturne-clip-officiel',
    title: 'Clip musical & teasers — Collection Nocturne',
    category: 'clips',
    client: 'Label Rive Sud',
    year: '2025',
    summary:
      'Écriture du scénario, tournage studio sous éclairage dramatique, stabilisation cinéma et livraison du master officiel accompagné de ses teasers réseaux.',
    outcome: '420 000 vues organiques lors des 14 premiers jours',
    deliverables: ['Clip master 4K', 'Captation plateau multi-axes', '4 teasers lancement TikTok'],
    imageUrl: '/src/assets/images/work_clip_shoot_1798022696678.jpg',
    featured: true,
    isBundled: true,
  },
];

export function formatMoney(amount: number, currency: Currency): string {
  if (currency === 'EUR') {
    return `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(amount)} €`;
  }
  return `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(amount)} FCFA`;
}

export const PROMO_ACTIVE = true;

const PROMO_XOF_MAP: Record<number, number> = {
  5000: 3000,
  10000: 7000,
  15000: 10000,
  20000: 13000,
  25000: 17000,
  35000: 23000,
  50000: 33000,
  65000: 43000,
  75000: 50000,
  120000: 80000,
  150000: 100000,
  200000: 130000,
  250000: 165000,
  450000: 300000,
};

export function getPromoPrice(originalAmount: number, currency: Currency): number {
  if (!PROMO_ACTIVE) return originalAmount;
  if (currency === 'XOF') {
    if (PROMO_XOF_MAP[originalAmount] !== undefined) {
      return PROMO_XOF_MAP[originalAmount];
    }
    return Math.max(1000, Math.round((originalAmount * 0.66) / 1000) * 1000);
  }
  return Math.max(1, Math.round(originalAmount * 0.66));
}

export function getDiscountPercent(originalAmount: number, promoAmount: number): number {
  if (!originalAmount || promoAmount >= originalAmount) return 0;
  return Math.round(((originalAmount - promoAmount) / originalAmount) * 100);
}

export function generateOrderRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `HVSL-${suffix}`;
}

export function toWhatsAppNumber(rawPhone: string): string {
  const digits = (rawPhone || '').replace(/\D/g, '');
  if (!digits) return '2250716622249';
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.length === 10 && digits.startsWith('0')) return `225${digits}`;
  return digits;
}

export function buildWhatsAppOrderUrl(
  targetPhone: string,
  order: {
    orderRef: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    serviceTitle: string;
    addons: string[];
    projectTitle: string;
    brief: string;
    deadline: string;
    operatorLabel: string;
    paymentRef: string;
    mobileNumber: string;
    amount: number;
    currency: Currency;
  },
): string {
  const lines = [
    `Bonjour HAÏDA VSL,`,
    `Nouvelle commande : *${order.orderRef}*`,
    ``,
    `Client : ${order.customerName}`,
    `Téléphone : ${order.customerPhone}`,
    order.customerEmail && order.customerEmail !== 'Non renseigné'
      ? `Email : ${order.customerEmail}`
      : null,
    ``,
    `Prestation : ${order.serviceTitle}`,
    order.addons.length > 0 ? `Options : ${order.addons.join(', ')}` : null,
    `Projet : ${order.projectTitle}`,
    `Délai souhaité : ${order.deadline}`,
    `Description : ${order.brief}`,
    ``,
    `Paiement : ${order.operatorLabel} (${order.mobileNumber})`,
    `Référence transfert : ${order.paymentRef}`,
    `*Montant total : ${formatMoney(order.amount, order.currency)}*`,
  ].filter(Boolean);

  return `https://wa.me/${toWhatsAppNumber(targetPhone)}?text=${encodeURIComponent(lines.join('\n'))}`;
}
