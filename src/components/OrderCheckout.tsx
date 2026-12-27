import React, { useEffect, useRef, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Check, Lock, MessageCircle, Printer, Smartphone } from 'lucide-react';
import {
  BRAND_LOGO,
  BRAND_PHONES,
  buildWhatsAppOrderUrl,
  formatMoney,
  formatPaymentLabel,
  generateOrderRef,
  getPromoPrice,
  MOBILE_OPERATORS,
  MobileOperatorId,
  SECRETARY_PHONE,
  SERVICE_ADDONS,
  SERVICES,
  toWhatsAppNumber,
} from '../lib/catalog';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Currency, ServiceOffer } from '../lib/types';
import { useAuth } from './AuthContext';

interface OrderCheckoutProps {
  currency: Currency;
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
  prefillTitle?: string;
  onOpenPortal: () => void;
}

interface ReceiptData {
  orderRef: string;
  customerName: string;
  customerPhone: string;
  serviceTitle: string;
  addons: string[];
  amount: number;
  currency: Currency;
  operatorLabel: string;
  paymentRef: string;
  mobileNumber: string;
  projectTitle: string;
  brief: string;
  customerEmail: string;
  deadline: string;
}

const BRIEF_HELPERS: Record<
  string,
  { placeholder: string; suggestions: { label: string; text: string }[] }
> = {
  'tiktok-monetise': {
    placeholder:
      'Ex. Je veux un compte TikTok (ou Facebook / YouTube) prêt pour la monétisation. Nom souhaité : ...',
    suggestions: [
      {
        label: 'Compte TikTok pro',
        text: 'Je souhaite commander un compte TikTok professionnel prêt pour la monétisation.',
      },
      {
        label: 'Page Facebook pro',
        text: 'Je souhaite créer et configurer une page Facebook professionnelle monétisable.',
      },
      {
        label: 'Chaîne YouTube',
        text: 'Je souhaite créer et optimiser une chaîne YouTube prête pour la monétisation.',
      },
    ],
  },
  'affiches-pub': {
    placeholder:
      'Ex. Affiche pour un concert / une boutique / une promotion, texte à mettre et numéro à afficher.',
    suggestions: [
      {
        label: 'Affiche événement',
        text: 'Je veux une affiche publicitaire pour mon événement (date, lieu et contact à préciser).',
      },
      {
        label: 'Affiche produit / promo',
        text: 'Je veux une affiche pour présenter mon produit et attirer des clients sur WhatsApp.',
      },
      {
        label: 'Carte de visite',
        text: 'Je veux une carte de visite professionnelle recto-verso avec mon nom et mes contacts.',
      },
    ],
  },
  'gestion-reseaux': {
    placeholder:
      'Ex. Lien ou nom de votre page, ce que vous vendez et vos objectifs (plus d’abonnés, plus de ventes...).',
    suggestions: [
      {
        label: 'Gérer ma page Facebook',
        text: 'Je veux confier la gestion mensuelle et la croissance de ma page Facebook professionnelle.',
      },
      {
        label: 'Lancer des pubs ciblées',
        text: 'Je souhaite des publications régulières et des publicités ciblées pour trouver plus de clients.',
      },
    ],
  },
  'site-web-pro': {
    placeholder:
      'Ex. Site pour présenter mon entreprise, vendre mes produits en ligne ou créer une application mobile.',
    suggestions: [
      {
        label: 'Site vitrine',
        text: 'Je souhaite un site vitrine moderne pour présenter mon activité et recevoir des commandes.',
      },
      {
        label: 'Boutique en ligne',
        text: 'Je souhaite un site e-commerce simple avec catalogue produits et commande par WhatsApp.',
      },
      {
        label: 'Application mobile',
        text: 'Je souhaite une application mobile et un site complet pour mon projet.',
      },
    ],
  },
  'montage-video-photo': {
    placeholder:
      'Ex. Nombre de vidéos ou photos à monter, format souhaité (TikTok, Reels, YouTube) et ambiance.',
    suggestions: [
      {
        label: 'Montage TikTok / Reels',
        text: 'Je veux faire monter des vidéos courtes dynamiques avec sous-titres pour TikTok et Reels.',
      },
      {
        label: 'Montage vidéo YouTube',
        text: 'Je veux un montage complet et soigné pour ma vidéo YouTube.',
      },
    ],
  },
  'tournage-clip': {
    placeholder:
      'Ex. Type de clip (musical, pub, événement), ville / lieu souhaité et date envisagée.',
    suggestions: [
      {
        label: 'Clip musical',
        text: 'Je souhaite réaliser un tournage de clip musical professionnel avec montage complet.',
      },
      {
        label: 'Vidéo publicitaire',
        text: 'Je souhaite tourner un spot publicitaire professionnel pour présenter mon entreprise.',
      },
    ],
  },
  'shooting-photo': {
    placeholder:
      'Ex. Type de shooting (portrait, produit, mode, événement), studio ou extérieur et date souhaitée.',
    suggestions: [
      {
        label: 'Shooting studio / portrait',
        text: 'Je souhaite réserver un shooting photo professionnel en studio avec photos retouchées.',
      },
      {
        label: 'Shooting produit / boutique',
        text: 'Je veux un shooting photo professionnel pour mettre en valeur mes produits et ma boutique.',
      },
      {
        label: 'Shooting événement',
        text: 'Je souhaite un photographe pour couvrir mon événement et livrer les photos retouchées.',
      },
    ],
  },
  'pub-radio': {
    placeholder:
      'Ex. Ce que vous voulez annoncer à la radio, ville / région ciblée et durée souhaitée du spot.',
    suggestions: [
      {
        label: 'Spot radio + orientation',
        text: 'Je veux un spot radio professionnel et vos recommandations de stations à forte audience.',
      },
      {
        label: 'Campagne sur station',
        text: 'Je souhaite diffuser ma publicité sur une station radio très écoutée pour toucher plus de monde.',
      },
    ],
  },
  'pub-pages': {
    placeholder:
      'Ex. Produit, boutique ou événement à promouvoir, pages choisies (FB, TikTok, YT) et numéro à mettre.',
    suggestions: [
      {
        label: 'Publier mon affiche / vidéo',
        text: 'Je souhaite diffuser ma publicité (affiche ou vidéo) sur vos pages pour attirer des clients.',
      },
      {
        label: 'Promouvoir ma boutique',
        text: 'Je veux faire connaître ma boutique et rediriger les clients directement vers mon WhatsApp.',
      },
    ],
  },
  'formation-ia': {
    placeholder:
      'Ex. Nombre de personnes à former, secteur d’activité de votre entreprise et format souhaité (présentiel ou en ligne).',
    suggestions: [
      {
        label: 'Initiation équipe IA',
        text: 'Je souhaite organiser un atelier d’initiation à l’IA pour former mon équipe et gagner du temps.',
      },
      {
        label: 'IA vente & marketing',
        text: 'Je veux former mon personnel à utiliser l’IA pour le marketing, la vente et la création de contenu.',
      },
      {
        label: 'Programme sur mesure',
        text: 'Je souhaite une formation IA complète et adaptée aux besoins spécifiques de mon entreprise.',
      },
    ],
  },
  'strategie-marketing': {
    placeholder:
      'Ex. Votre activité ou produit, vos objectifs de vente et vos canaux actuels (boutique, réseaux, WhatsApp...).',
    suggestions: [
      {
        label: 'Audit & plan d’action',
        text: 'Je souhaite un audit marketing de mon activité avec un plan d’action concret pour attirer plus de clients.',
      },
      {
        label: 'Stratégie réseaux & ventes',
        text: 'Je veux une stratégie marketing sur 30 jours pour augmenter ma visibilité et mes ventes sur les réseaux.',
      },
      {
        label: 'Lancement de marque / produit',
        text: 'Je prépare le lancement d’un produit ou d’une marque et je veux une stratégie complète de communication.',
      },
    ],
  },
  'decor-evenement': {
    placeholder:
      'Ex. Type d’événement (mariage, anniversaire, baptême, conférence, concert), lieu, date, nombre d’invités et couleurs souhaitées.',
    suggestions: [
      {
        label: 'Mariage / réception',
        text: 'Je souhaite un décor complet et élégant pour mon mariage (lieu, date et couleurs à préciser).',
      },
      {
        label: 'Anniversaire / baptême',
        text: 'Je veux une belle décoration avec arche, éclairage et coin photo pour un anniversaire ou un baptême.',
      },
      {
        label: 'Conférence / concert',
        text: 'Je souhaite une scénographie et décoration professionnelle pour une conférence, un gala ou un concert.',
      },
    ],
  },
  'animation-ceremonie': {
    placeholder:
      'Ex. Type d’événement (mariage, événement artistique, conférence, animation sportive...), date, lieu et durée souhaitée.',
    suggestions: [
      {
        label: 'Mariage / cérémonie',
        text: 'Je souhaite réserver un animateur / maître de cérémonie professionnel pour mon mariage.',
      },
      {
        label: 'Événement artistique',
        text: 'Je veux un animateur dynamique pour présenter et animer mon événement artistique ou concert.',
      },
      {
        label: 'Conférence / sport',
        text: 'Je souhaite un animateur professionnel pour une conférence ou une animation sportive.',
      },
    ],
  },
};

const DEFAULT_BRIEF_HELPER = {
  placeholder: 'Expliquez simplement ce que vous souhaitez commander (exemple, style ou délai).',
  suggestions: [
    {
      label: 'Demande rapide',
      text: 'Je souhaite commander cette prestation et échanger rapidement avec votre équipe sur WhatsApp.',
    },
  ],
};

export function OrderCheckout({
  currency,
  selectedServiceId,
  onSelectServiceId,
  prefillTitle = '',
  onOpenPortal,
}: OrderCheckoutProps) {
  const { user, profile } = useAuth();
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [projectTitle, setProjectTitle] = useState('');
  const [customerNameInput, setCustomerNameInput] = useState('');
  const [customerEmailInput, setCustomerEmailInput] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deadline, setDeadline] = useState('7 à 14 jours');
  const [brief, setBrief] = useState('');
  const [operatorId, setOperatorId] = useState<MobileOperatorId>('wave');
  const [mobileNumber, setMobileNumber] = useState('');
  const [txReference, setTxReference] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const activeOperator =
    MOBILE_OPERATORS.find((op) => op.id === operatorId) || MOBILE_OPERATORS[0];

  useEffect(() => {
    if (prefillTitle) {
      setProjectTitle(`Projet similaire à : ${prefillTitle}`.slice(0, 140));
    }
  }, [prefillTitle]);

  useEffect(() => {
    if (profile?.phone && !customerPhone) {
      setCustomerPhone(profile.phone);
    }
  }, [profile?.phone, customerPhone]);

  const hasPrefilledNameRef = useRef(false);

  useEffect(() => {
    if (!user) {
      hasPrefilledNameRef.current = false;
      return;
    }
    const defaultName = profile?.displayName || user.displayName || '';
    if (defaultName && !hasPrefilledNameRef.current) {
      setCustomerNameInput((prev) => prev || defaultName);
      hasPrefilledNameRef.current = true;
    }
  }, [user, profile?.displayName]);

  const service: ServiceOffer =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const [selectedTierId, setSelectedTierId] = useState<string>('');

  useEffect(() => {
    if (service.tiers && service.tiers.length > 0) {
      setSelectedTierId((prev) =>
        service.tiers!.some((t) => t.id === prev) ? prev : service.tiers![0].id,
      );
    } else {
      setSelectedTierId('');
    }
  }, [service.id, service.tiers]);

  const activeTier = service.tiers?.find((t) => t.id === selectedTierId) || service.tiers?.[0];

  const addonsObjects = SERVICE_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const originalBasePrice = activeTier
    ? currency === 'EUR'
      ? activeTier.priceEur
      : activeTier.priceXof
    : currency === 'EUR'
      ? service.priceEur
      : service.priceXof;
  const basePrice = getPromoPrice(originalBasePrice, currency);
  const addonsTotal = addonsObjects.reduce(
    (sum, a) => sum + (currency === 'EUR' ? a.priceEur : a.priceXof),
    0,
  );
  const originalGrandTotal = originalBasePrice + addonsTotal;
  const grandTotal = basePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const briefHelper = BRIEF_HELPERS[service.id] || DEFAULT_BRIEF_HELPER;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const effectiveName = (
      customerNameInput.trim() ||
      (user ? profile?.displayName || user.displayName || user.email?.split('@')[0] || '' : '')
    ).slice(0, 120);

    if (effectiveName.length < 2) {
      setErrorMsg('Veuillez indiquer votre nom complet (minimum 2 caractères).');
      return;
    }
    if (customerPhone.trim().length < 6) {
      setErrorMsg('Veuillez renseigner un numéro de téléphone ou WhatsApp valide.');
      return;
    }
    if (brief.trim().length < 10) {
      setErrorMsg(
        'Ajoutez quelques mots dans la description (minimum 10 caractères) ou touchez un exemple proposé.',
      );
      return;
    }

    const phoneDigits = mobileNumber.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setErrorMsg(`Veuillez saisir votre numéro ${activeOperator.label} valide.`);
      return;
    }
    const paymentLast4 = phoneDigits.slice(-4);
    const cleanedTx = txReference.trim().replace(/\s+/g, '-').slice(0, 40);
    const paymentRef = cleanedTx
      ? `${activeOperator.prefix}-${cleanedTx}`
      : `${activeOperator.prefix}-${Date.now().toString().slice(-6)}`;

    const emailCandidate = user?.email
      ? user.email.trim()
      : customerEmailInput.trim();
    if (emailCandidate && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailCandidate)) {
      setErrorMsg('Veuillez saisir une adresse email valide ou laisser ce champ vide.');
      return;
    }
    const effectiveEmail = (emailCandidate || 'sans-email@haidavsl.local').slice(0, 200);
    const effectiveProjectTitle = (
      projectTitle.trim() || `${service.shortTitle} — ${effectiveName}`
    ).slice(0, 140);

    setSubmitting(true);
    const orderRef = generateOrderRef();
    const orderId = `${orderRef}-${Date.now().toString(36)}`;
    const isAuthenticatedVerified = Boolean(user && user.email && user.emailVerified);
    const orderUserId = isAuthenticatedVerified && user ? user.uid : 'guest';

    const effectiveServiceTitle = activeTier
      ? `${service.shortTitle} — ${activeTier.label}`
      : service.title;

    const payload = {
      orderRef,
      userId: orderUserId,
      customerName: effectiveName,
      customerEmail: effectiveEmail,
      customerPhone: customerPhone.trim().slice(0, 40),
      serviceId: service.id.slice(0, 64),
      serviceTitle: effectiveServiceTitle.slice(0, 140),
      addons: addonsObjects.map((a) => a.label.slice(0, 100)).slice(0, 6),
      currency,
      amount: grandTotal,
      paymentMethod: 'mobile_money' as const,
      paymentRef: paymentRef.slice(0, 80),
      paymentLast4: paymentLast4.slice(0, 8),
      projectTitle: effectiveProjectTitle,
      brief: brief.trim().slice(0, 2000),
      deadline: deadline.slice(0, 40),
      status: 'pending',
      deliveryUrl: '',
      adminNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'orders', orderId), payload);
      const receiptData: ReceiptData = {
        orderRef,
        customerName: effectiveName,
        customerPhone: customerPhone.trim(),
        serviceTitle: effectiveServiceTitle,
        addons: payload.addons,
        amount: grandTotal,
        currency,
        operatorLabel: formatPaymentLabel(payload.paymentMethod, payload.paymentRef),
        paymentRef: payload.paymentRef,
        mobileNumber: mobileNumber.trim(),
        projectTitle: payload.projectTitle,
        brief: payload.brief,
        customerEmail: emailCandidate || 'Non renseigné',
        deadline: payload.deadline,
      };
      setReceipt(receiptData);
      try {
        localStorage.setItem('haida_vsl_last_receipt', JSON.stringify(receiptData));
      } catch {
        // Ignore storage errors in private browsing
      }
      setProjectTitle('');
      setBrief('');
      setSelectedAddons([]);
      setMobileNumber('');
      setTxReference('');
      if (!user) {
        setCustomerNameInput('');
        setCustomerEmailInput('');
      }
    } catch (err) {
      setErrorMsg('Impossible d’enregistrer la commande. Vérifiez les champs et réessayez.');
      try {
        handleFirestoreError(err, OperationType.CREATE, `orders/${orderId}`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="commander" className="py-20 md:py-24 haida-grid-light border-b border-[#061A5E]/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold text-[#F27D16] mb-2">
              Commande en ligne &amp; règlement sécurisé
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#061A5E]"
              style={{ textWrap: 'balance' }}
            >
              Configurez et lancez votre projet
            </h2>
            <div className="w-16 h-1 haida-accent-bar mt-4" aria-hidden="true" />
          </div>

          <p className="text-xs font-semibold text-[#061A5E] bg-white border border-[#061A5E]/15 px-3.5 py-2 whitespace-nowrap self-start">
            Devise : FCFA (XOF)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#061A5E]/12 shadow-sm p-6 md:p-9 space-y-8">
            <div>
              <label htmlFor="service-select" className="block text-xs font-semibold text-[#061A5E] mb-2">
                1. Prestation principale
              </label>
              <select
                id="service-select"
                value={service.id}
                onChange={(e) => onSelectServiceId(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#F4F7FC] border border-[#061A5E]/20 text-[#061A5E] focus:outline-none focus:border-[#0B43CC]"
              >
                {SERVICES.map((item) => {
                  const minP = getPromoPrice(
                    currency === 'EUR' ? item.priceEur : item.priceXof,
                    currency,
                  );
                  const maxRaw = currency === 'EUR' ? item.maxPriceEur : item.maxPriceXof;
                  const maxP = maxRaw ? getPromoPrice(maxRaw, currency) : undefined;
                  const priceLabel = maxP
                    ? `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(minP)} – ${formatMoney(maxP, currency)}`
                    : formatMoney(minP, currency);
                  return (
                    <option key={item.id} value={item.id}>
                      {item.index}. {item.title} — PROMO {priceLabel}
                    </option>
                  );
                })}
              </select>

              {service.tiers && service.tiers.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs text-[#061A5E]/75 mb-2 font-medium">
                    Choisissez votre formule
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {service.tiers.map((tier) => {
                      const isActive = activeTier?.id === tier.id;
                      const oldTierPrice = currency === 'EUR' ? tier.priceEur : tier.priceXof;
                      const promoTierPrice = getPromoPrice(oldTierPrice, currency);
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedTierId(tier.id)}
                          className={`text-left p-3 border transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#0B43CC] bg-[#0B43CC]/10 text-[#061A5E]'
                              : 'border-[#061A5E]/15 bg-white text-[#061A5E] hover:border-[#0B43CC]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="text-xs font-bold">{tier.label}</p>
                            <span className="bg-[#DC2626] text-white text-[9px] font-extrabold px-1.5 py-0.5 shrink-0">
                              PROMO
                            </span>
                          </div>
                          <p className="text-[11px] text-[#061A5E]/70 mt-0.5 leading-snug">
                            {tier.description}
                          </p>
                          <div className="mt-2">
                            <span className="block font-mono tabular-nums text-[11px] text-red-600 line-through">
                              {formatMoney(oldTierPrice, currency)}
                            </span>
                            <span className="block font-mono tabular-nums text-sm font-extrabold text-emerald-700">
                              {formatMoney(promoTierPrice, currency)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#061A5E] mb-3">
                2. Options complémentaires (facultatif)
              </p>
              <div className="divide-y divide-[#061A5E]/10 border border-[#061A5E]/15">
                {SERVICE_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  const addonPrice = currency === 'EUR' ? addon.priceEur : addon.priceXof;
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between gap-4 px-4 py-3.5 text-sm cursor-pointer transition-colors ${
                        checked ? 'bg-[#0B43CC]/8' : 'hover:bg-[#F4F7FC]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="w-4 h-4 accent-[#0B43CC]"
                        />
                        <span className="text-[#061A5E]">{addon.label}</span>
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#061A5E]/70 whitespace-nowrap">
                        +{formatMoney(addonPrice, currency)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#061A5E]">
                3. Votre nom &amp; description de la commande
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="customer-name" className="block text-xs font-medium text-[#061A5E] mb-1.5">
                    Votre nom complet *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={120}
                    value={customerNameInput}
                    onChange={(e) => setCustomerNameInput(e.target.value)}
                    placeholder="Ex. Kouadio Jean"
                    className="w-full px-4 py-2.5 text-sm border border-[#061A5E]/25 bg-white text-[#061A5E] focus:outline-none focus:border-[#0B43CC]"
                  />
                </div>
                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-medium text-[#061A5E] mb-1.5">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    maxLength={40}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Ex. 07 13 34 13 70"
                    className="w-full px-4 py-2.5 text-sm border border-[#061A5E]/25 bg-white text-[#061A5E] focus:outline-none focus:border-[#0B43CC]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="project-title" className="block text-xs text-neutral-600 mb-1.5">
                    Nom de la marque ou projet (optionnel)
                  </label>
                  <input
                    id="project-title"
                    type="text"
                    maxLength={140}
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="Ex. Boutique Étoile, Ma chaîne..."
                    className="w-full px-4 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0B43CC]"
                  />
                </div>
                <div>
                  <label htmlFor="deadline" className="block text-xs text-neutral-600 mb-1.5">
                    Délai souhaité
                  </label>
                  <select
                    id="deadline"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0B43CC]"
                  >
                    <option value="Urgent (48 h)">Urgent (48 h)</option>
                    <option value="3 à 6 jours">3 à 6 jours</option>
                    <option value="7 à 14 jours">7 à 14 jours</option>
                    <option value="Flexible (1 mois)">Flexible (1 mois)</option>
                  </select>
                </div>
              </div>

              {!user && (
                <div>
                  <label htmlFor="customer-email" className="block text-xs text-neutral-600 mb-1.5">
                    Adresse email (optionnel)
                  </label>
                  <input
                    id="customer-email"
                    type="email"
                    autoComplete="email"
                    maxLength={200}
                    value={customerEmailInput}
                    onChange={(e) => setCustomerEmailInput(e.target.value)}
                    placeholder="Ex. nom@exemple.com"
                    className="w-full px-4 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0B43CC]"
                  />
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label htmlFor="project-brief" className="block text-xs font-medium text-[#061A5E]">
                    Expliquez simplement ce que vous voulez *
                  </label>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      brief.trim().length >= 10 ? 'text-emerald-700' : 'text-neutral-500'
                    }`}
                  >
                    {brief.trim().length >= 10
                      ? 'Description prête'
                      : `${brief.trim().length}/10 min.`}
                  </span>
                </div>

                <div className="mb-2">
                  <p className="text-[11px] text-[#061A5E]/65 mb-1.5">
                    Pour aller plus vite, touchez un exemple à adapter :
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {briefHelper.suggestions.map((suggestion) => (
                      <button
                        key={suggestion.label}
                        type="button"
                        onClick={() => setBrief(suggestion.text)}
                        className="px-2.5 py-1.5 text-[11px] font-medium bg-[#F4F7FC] text-[#061A5E] border border-[#061A5E]/20 hover:border-[#0B43CC] hover:bg-[#0B43CC]/10 transition-colors cursor-pointer"
                      >
                        + {suggestion.label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  id="project-brief"
                  rows={3}
                  required
                  maxLength={2000}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder={briefHelper.placeholder}
                  className="w-full px-4 py-2.5 text-sm border border-[#061A5E]/25 bg-white text-[#061A5E] focus:outline-none focus:border-[#0B43CC] resize-y"
                />
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-neutral-200">
              <p className="text-xs font-semibold text-[#061A5E] pt-4">
                4. Moyen de paiement (Wave, Orange Money ou MTN Money)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {MOBILE_OPERATORS.map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    onClick={() => setOperatorId(op.id)}
                    className={`flex items-center justify-center gap-2 py-3 px-3 text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                      operatorId === op.id
                        ? op.activeClass
                        : 'border-[#061A5E]/20 bg-white text-[#061A5E] hover:border-[#0B43CC]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span>{op.label}</span>
                  </button>
                ))}
              </div>

              <div className="bg-[#F4F7FC] p-4 border border-[#061A5E]/15 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="mm-number" className="block text-xs text-[#061A5E]/80 mb-1.5">
                      Votre numéro {activeOperator.label} *
                    </label>
                    <input
                      id="mm-number"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="Ex. 07 16 62 22 49"
                      maxLength={25}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0B43CC]"
                    />
                  </div>
                  <div>
                    <label htmlFor="mm-tx" className="block text-xs text-[#061A5E]/80 mb-1.5">
                      Référence de transaction (optionnel)
                    </label>
                    <input
                      id="mm-tx"
                      type="text"
                      value={txReference}
                      onChange={(e) => setTxReference(e.target.value)}
                      placeholder="ID reçu après transfert"
                      maxLength={40}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0B43CC]"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-[#061A5E]/70 leading-relaxed flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <span>Transfert {activeOperator.label} vers nos lignes officielles :</span>
                  <a
                    href={`https://wa.me/${toWhatsAppNumber(BRAND_PHONES[0])}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono tabular-nums font-bold text-[#061A5E] hover:text-[#15803D] transition-colors"
                  >
                    <MessageCircle className="w-3 h-3 text-[#25D366] shrink-0" />
                    {BRAND_PHONES[0]}
                  </a>
                  <span>/</span>
                  <a
                    href={`https://wa.me/${toWhatsAppNumber(BRAND_PHONES[1])}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono tabular-nums font-bold text-[#061A5E] hover:text-[#15803D] transition-colors"
                  >
                    <MessageCircle className="w-3 h-3 text-[#25D366] shrink-0" />
                    {BRAND_PHONES[1]}
                  </a>
                  <span>. Indiquez la référence reçue si le transfert est déjà effectué.</span>
                </p>
              </div>
            </div>
          </div>

          <aside className="relative overflow-hidden lg:col-span-5 lg:sticky lg:top-24 bg-[#061A5E] text-white p-7 md:p-8 shadow-xl shadow-[#061A5E]/15">
            <div className="absolute top-0 left-0 right-0 h-1 haida-accent-bar" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold tracking-tight mb-6 pt-1">
              Récapitulatif de commande
            </h3>

            <div className="space-y-4 text-sm border-b border-white/15 pb-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-white">
                    {activeTier ? `${service.shortTitle} · ${activeTier.label}` : service.shortTitle}
                  </p>
                  <p className="text-xs text-blue-200/80 mt-0.5">{service.turnaround}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block font-mono tabular-nums text-xs text-red-300 line-through">
                    {formatMoney(originalBasePrice, currency)}
                  </span>
                  <span className="block font-mono tabular-nums font-bold text-[#4ADE80] whitespace-nowrap">
                    {formatMoney(basePrice, currency)}
                  </span>
                </div>
              </div>

              {addonsObjects.map((addon) => (
                <div key={addon.id} className="flex items-start justify-between gap-4 text-blue-100">
                  <span className="text-xs">{addon.label}</span>
                  <span className="font-mono tabular-nums text-xs whitespace-nowrap">
                    +{formatMoney(currency === 'EUR' ? addon.priceEur : addon.priceXof, currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="py-6 flex items-end justify-between gap-4">
              <div>
                <span className="inline-block bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 mb-1">
                  PROMO FÊTES
                </span>
                <span className="block text-sm text-blue-100">Total estimé</span>
              </div>
              <div className="text-right">
                <span className="block font-mono tabular-nums text-sm text-red-300 line-through">
                  {formatMoney(originalGrandTotal, currency)}
                </span>
                <span className="font-mono tabular-nums text-3xl font-extrabold text-[#4ADE80]">
                  {formatMoney(grandTotal, currency)}
                </span>
              </div>
            </div>

            <div className="text-xs text-blue-200/85 space-y-1.5 mb-6">
              <p>Mode choisi : {activeOperator.label}</p>
              <p>
                {user
                  ? `Compte rattaché : ${user.email}`
                  : 'Aucun compte ni connexion requis pour commander.'}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-5 p-3 text-xs bg-red-500/20 border border-red-300/40 text-red-50 leading-relaxed">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 text-sm font-bold bg-[#F7C600] text-[#061A5E] hover:bg-[#FFD324] disabled:opacity-60 transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{submitting ? 'Enregistrement...' : 'Valider la commande'}</span>
            </button>

            <p className="mt-4 text-[11px] text-blue-200/75 leading-relaxed">
              Après validation, envoyez directement votre commande pré-remplie sur le{' '}
              <strong className="text-white">WhatsApp du Secrétariat ({SECRETARY_PHONE})</strong> en
              1 clic pour confirmation rapide de votre règlement Wave, Orange Money ou MTN Money.
            </p>
          </aside>
        </form>
      </div>

      {receipt && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-title"
          onClick={() => setReceipt(null)}
        >
          <div
            className="bg-white text-[#061A5E] w-full max-w-lg p-7 md:p-8 border border-[#061A5E]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-[#061A5E]/10">
              <img
                src={BRAND_LOGO}
                alt="HAÏDA VSL"
                className="h-10 w-auto object-contain"
              />
              <div className="w-9 h-9 bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
            </div>
            <h3 id="receipt-title" className="font-display text-2xl font-semibold tracking-tight">
              Commande enregistrée
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              {user
                ? 'Votre dossier est désormais suivi dans votre espace client HAÏDA VSL.'
                : 'Votre commande a bien été transmise à l’équipe HAÏDA VSL. Conservez ou imprimez votre référence ci-dessous.'}
            </p>

            <dl className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-500">Référence</dt>
                <dd className="font-mono tabular-nums font-semibold">{receipt.orderRef}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-500">Client</dt>
                <dd className="text-right font-medium">{receipt.customerName}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-500">Prestation</dt>
                <dd className="text-right font-medium">{receipt.serviceTitle}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-500">Projet</dt>
                <dd className="text-right">{receipt.projectTitle}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-500">Paiement</dt>
                <dd className="text-right">
                  {receipt.operatorLabel} · {receipt.paymentRef}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-500">Montant total</dt>
                <dd className="font-mono tabular-nums font-semibold">
                  {formatMoney(receipt.amount, receipt.currency)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2.5 no-print">
              <a
                href={buildWhatsAppOrderUrl(SECRETARY_PHONE, receipt)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 text-sm font-bold bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>
                  Envoyer ma commande sur WhatsApp · Secrétariat ({SECRETARY_PHONE})
                </span>
              </a>
              <a
                href={buildWhatsAppOrderUrl(BRAND_PHONES[0], receipt)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 text-xs font-semibold border border-[#16A34A]/40 bg-[#16A34A]/8 text-[#15803D] hover:bg-[#16A34A]/15 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Envoyer aussi à la direction ({BRAND_PHONES[0]})</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 text-sm font-semibold bg-[#061A5E] text-white hover:bg-[#0B43CC] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Imprimer le reçu
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    onOpenPortal();
                  }}
                  className="px-4 py-2.5 text-sm font-medium border border-[#061A5E]/25 text-[#061A5E] hover:border-[#061A5E] cursor-pointer"
                >
                  Ouvrir mon espace client
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="px-4 py-2.5 text-sm font-medium border border-[#061A5E]/25 text-[#061A5E] hover:border-[#061A5E] cursor-pointer"
                >
                  Fermer
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
