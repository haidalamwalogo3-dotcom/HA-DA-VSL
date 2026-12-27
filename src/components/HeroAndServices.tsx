import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import {
  BRAND_PHONES,
  BRAND_POSTER,
  BRAND_SLOGAN,
  FACEBOOK_POSTER,
  formatMoney,
  getDiscountPercent,
  getPromoPrice,
  SERVICES,
  SECRETARY_PHONE,
  TIKTOK_POSTER,
  toWhatsAppNumber,
  YOUTUBE_POSTER,
} from '../lib/catalog';
import { Currency, ServiceOffer } from '../lib/types';
import { FestiveGarland, HeroChristmasGarland } from './FestiveDecor';
import { SafeImage } from './SafeImage';

interface HeroAndServicesProps {
  currency: Currency;
  onSelectServiceToOrder: (service: ServiceOffer, prefill?: string) => void;
  onScrollToCatalog: () => void;
}

const SOCIAL_OFFERS = [
  {
    id: 'tiktok',
    title: 'Compte TikTok pro & monétisé',
    subtitle: 'Création, optimisation & accompagnement à la monétisation',
    oldPriceRange: '5 000 – 15 000 FCFA',
    priceRange: '3 000 – 10 000 FCFA',
    cta: 'Commander TikTok',
    prefill: 'Création & monétisation compte TikTok',
    image: TIKTOK_POSTER,
    buttonClass: 'bg-[#061A5E] text-white hover:bg-[#0B43CC]',
  },
  {
    id: 'facebook',
    title: 'Page Facebook pro & monétisée',
    subtitle: 'Création de page, gestion pro, pubs ciblées & monétisation',
    oldPriceRange: '5 000 – 15 000 FCFA',
    priceRange: '3 000 – 10 000 FCFA',
    cta: 'Commander Facebook',
    prefill: 'Création & monétisation page Facebook',
    image: FACEBOOK_POSTER,
    buttonClass: 'bg-[#0B43CC] text-white hover:bg-[#061A5E]',
  },
  {
    id: 'youtube',
    title: 'Chaîne YouTube pro & monétisée',
    subtitle: 'Création, optimisation, croissance abonnés & monétisation',
    oldPriceRange: '5 000 – 15 000 FCFA',
    priceRange: '3 000 – 10 000 FCFA',
    cta: 'Commander YouTube',
    prefill: 'Création & monétisation chaîne YouTube',
    image: YOUTUBE_POSTER,
    buttonClass: 'bg-[#C81E1E] text-white hover:bg-[#9B1C1C]',
  },
];

export function HeroAndServices({
  currency,
  onSelectServiceToOrder,
  onScrollToCatalog,
}: HeroAndServicesProps) {
  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden haida-hero-bg text-white"
      >
        <div className="absolute inset-0 haida-grid-dark pointer-events-none" aria-hidden="true" />
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F7C600]/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-1 haida-festive-bar pointer-events-none"
          aria-hidden="true"
        />

        <HeroChristmasGarland />

        <div className="relative max-w-[1200px] mx-auto px-5 md:px-8 pt-6 pb-14 md:pt-8 md:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-4">
                  <p className="text-xs font-semibold text-[#F7C600] tracking-wide">
                    {BRAND_SLOGAN}
                  </p>
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-[#B91C1C] border border-[#F7C600]/80 px-2.5 py-0.5"
                  >
                    <Sparkles className="w-3 h-3 text-[#F7C600] haida-star-pulse" aria-hidden="true" />
                    Édition Fêtes 2027
                  </span>
                </div>
                <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-4">
                  <h1
                    className="font-display font-bold tracking-tight text-white leading-[1.06] flex-1"
                    style={{
                      fontSize: 'clamp(2.1rem, 3.85vw, 3.4rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Créez, monétisez et{' '}
                    <span className="text-[#F7C600] drop-shadow-[0_0_14px_rgba(247,198,0,0.45)]">
                      boostez
                    </span>{' '}
                    votre présence en ligne.
                  </h1>
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden ring-2 ring-[#F7C600] shadow-xl shadow-red-950/45 bg-[#061A5E] shrink-0 self-start sm:self-center">
                    <SafeImage
                      src="/src/assets/images/santa_haida_hero_1798367260675.jpg"
                      alt="Père Noël souriant HAÏDA VSL"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="w-28 h-1 haida-festive-bar mt-5 mb-5" aria-hidden="true" />
                <p className="text-[16px] leading-[1.65] text-blue-50/90 max-w-xl">
                  HAÏDA VSL accompagne créateurs, artistes et entreprises de bout en bout : comptes
                  monétisés TikTok, Facebook et YouTube, affiches publicitaires, cartes de visite,
                  gestion des réseaux, applications mobiles, sites web professionnels, montage
                  vidéo/photo et tournage de clips 4K.
                </p>
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectServiceToOrder(SERVICES[0])}
                    className="px-6 py-3.5 text-sm font-bold bg-[#F7C600] text-[#061A5E] hover:bg-[#FFD324] haida-gold-glow transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    Commander une prestation
                  </button>
                  <button
                    type="button"
                    onClick={onScrollToCatalog}
                    className="px-5 py-3.5 text-sm font-semibold text-white border border-[#F7C600]/65 hover:bg-white/10 hover:border-[#F7C600] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    Voir le catalogue
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-blue-100/90 pt-1">
                  <a
                    href={`https://wa.me/${toWhatsAppNumber(SECRETARY_PHONE)}?text=${encodeURIComponent('Bonjour Secrétariat HAÏDA VSL, je souhaite passer une commande.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] px-3 py-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Commandes WhatsApp · Secrétariat :</span>
                    <span className="font-mono tabular-nums">{SECRETARY_PHONE}</span>
                  </a>
                  <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-[#F7C600]">
                    <a
                      href={`https://wa.me/${toWhatsAppNumber(BRAND_PHONES[0])}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono tabular-nums hover:text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                      {BRAND_PHONES[0]}
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={`https://wa.me/${toWhatsAppNumber(BRAND_PHONES[1])}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono tabular-nums hover:text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                      {BRAND_PHONES[1]}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[540px]">
                <div
                  className="hidden sm:block absolute -top-3 -right-3 w-24 h-24 border-t-4 border-r-4 border-[#F7C600] pointer-events-none"
                  aria-hidden="true"
                />
                <Sparkles
                  className="hidden sm:block absolute -top-6 -right-6 w-5 h-5 text-[#F7C600] haida-star-pulse pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="hidden sm:block absolute -bottom-3 -left-3 w-24 h-24 border-b-4 border-l-4 border-[#F27D16] pointer-events-none"
                  aria-hidden="true"
                />
                <Sparkles
                  className="hidden sm:block absolute -bottom-6 -left-6 w-5 h-5 text-[#F27D16] haida-star-pulse pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative bg-white p-2 shadow-2xl shadow-black/35 ring-1 ring-[#F7C600]/45">
                  <SafeImage
                    src={BRAND_POSTER}
                    alt="Affiche officielle HAÏDA VSL — Innover, Créer, Réussir"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 bg-white/[0.07] backdrop-blur-sm border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            <div className="p-5 md:p-6">
              <p className="font-mono tabular-nums text-2xl md:text-3xl font-semibold text-[#F7C600]">
                3
              </p>
              <p className="mt-1 text-xs text-blue-100/85">
                Réseaux monétisés : TikTok, Facebook &amp; YouTube
              </p>
            </div>
            <div className="p-5 md:p-6">
              <p className="font-mono tabular-nums text-2xl md:text-3xl font-semibold text-[#F7C600]">
                4K
              </p>
              <p className="mt-1 text-xs text-blue-100/85">
                Captation clips, montage cinéma et étalonnage
              </p>
            </div>
            <div className="p-5 md:p-6">
              <p className="font-mono tabular-nums text-2xl md:text-3xl font-semibold text-[#F7C600]">
                48 h
              </p>
              <p className="mt-1 text-xs text-blue-100/85">
                Option livraison prioritaire disponible à la commande
              </p>
            </div>
            <div className="p-5 md:p-6">
              <p className="font-mono tabular-nums text-2xl md:text-3xl font-semibold text-[#F7C600]">
                100 %
              </p>
              <p className="mt-1 text-xs text-blue-100/85">
                Commande directe sans compte · Wave, Orange &amp; MTN
              </p>
            </div>
          </div>
        </div>
        <div className="relative mt-2">
          <FestiveGarland />
        </div>
      </section>

      <section
        id="promo-fetes"
        className="relative bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C] to-[#7F1D1D] text-white border-y-4 border-[#F7C600] overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,rgba(247,198,0,0.22),transparent_70%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-12 flex flex-col items-center text-center gap-5">
          <span className="inline-flex items-center gap-1.5 bg-[#F7C600] text-[#7F1D1D] font-extrabold text-xs tracking-wider uppercase px-3.5 py-1 shadow-md">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            -30% à -40% sur tous nos services
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
            style={{ textWrap: 'balance' }}
          >
            🎄 PROMO FÊTES DE FIN D&apos;ANNÉE 🎉
          </h2>
          <p className="text-base md:text-lg text-amber-50 max-w-2xl leading-relaxed font-medium">
            Pour remercier tous nos clients, HAÏDA VSL réduit ses prix ! Profitez-en avant la fin
            des fêtes.
          </p>
          <a
            href={`https://wa.me/2250716622249?text=${encodeURIComponent("Bonjour HAÏDA VSL, je veux profiter de la promo des fêtes")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm md:text-base px-7 py-4 border-2 border-[#F7C600] shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Je profite de la promo</span>
          </a>
        </div>
      </section>

      <section id="services" className="py-20 md:py-24 border-b border-[#061A5E]/10 haida-grid-light">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold text-[#F27D16] mb-2">
                Nos solutions numériques
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#061A5E]"
                style={{ textWrap: 'balance' }}
              >
                Nos expertises réunies sous un seul{' '}
                <span className="underline decoration-[#F7C600] decoration-4 underline-offset-4">
                  studio
                </span>
              </h2>
              <div className="w-20 h-1 haida-festive-bar mt-4" aria-hidden="true" />
              <p className="mt-4 text-[#061A5E]/70 max-w-2xl leading-relaxed">
                Choisissez une prestation unique ou combinez plusieurs livrables. Chaque commande
                inclut un suivi transparent depuis votre espace personnel et un échange direct avec
                notre équipe.
              </p>
            </div>
            <p className="text-xs text-[#061A5E]/70 whitespace-nowrap shrink-0 font-semibold border border-[#061A5E]/15 bg-white px-3.5 py-2">
              Tarifs indicatifs · FCFA
            </p>
          </div>

          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#0B43CC] mb-1.5">
                  Commande rapide sans compte
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#061A5E]">
                  Comptes TikTok, Facebook &amp; YouTube
                </h3>
              </div>
              <div className="text-right">
                <span className="inline-block bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 mb-1 tracking-wide">
                  PROMO
                </span>
                <p className="font-mono tabular-nums text-xs text-red-600 line-through">
                  5 000 – 15 000 FCFA
                </p>
                <p className="font-mono tabular-nums text-base font-extrabold text-emerald-700 whitespace-nowrap">
                  3 000 – 10 000 FCFA
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SOCIAL_OFFERS.map((offer) => (
                <article
                  key={offer.id}
                  className="relative bg-white border border-[#DC2626]/25 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-[#061A5E]/10 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="absolute top-3 left-3 z-10 bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 tracking-wide shadow">
                    PROMO
                  </span>
                  <div>
                    <div className="aspect-[4/3] w-full bg-white p-2 border-b border-[#061A5E]/10 overflow-hidden">
                      <SafeImage
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-5 pb-0">
                      <h4 className="font-display text-lg font-bold text-[#061A5E] leading-snug">
                        {offer.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-[#061A5E]/75 leading-relaxed">
                        {offer.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-4 mt-4 border-t border-[#061A5E]/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="block font-mono tabular-nums text-[11px] text-red-600 line-through">
                        {offer.oldPriceRange}
                      </span>
                      <span className="block font-mono tabular-nums text-sm font-extrabold text-emerald-700">
                        {offer.priceRange}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectServiceToOrder(SERVICES[0], offer.prefill)}
                      className={`px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1 ${offer.buttonClass}`}
                    >
                      {offer.cta}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {SERVICES.map((service, idx) => {
              const isEventSpotlight =
                service.id === 'decor-evenement' ||
                service.id === 'animation-ceremonie';
              const isCorporateSpotlight =
                service.id === 'formation-ia' ||
                service.id === 'strategie-marketing';
              const isAdSpotlight =
                service.id === 'pub-radio' || service.id === 'pub-pages';
              const colSpan =
                isEventSpotlight || isCorporateSpotlight || isAdSpotlight
                  ? 'md:col-span-6'
                  : idx === 0 || idx === 3
                    ? 'md:col-span-7'
                    : idx === 4 || idx === 5 || idx === 6
                      ? 'md:col-span-4'
                      : 'md:col-span-5';
              const price =
                currency === 'EUR' ? service.priceEur : service.priceXof;
              const maxPrice =
                currency === 'EUR' ? service.maxPriceEur : service.maxPriceXof;
              const promoPrice = getPromoPrice(price, currency);
              const promoMaxPrice = maxPrice ? getPromoPrice(maxPrice, currency) : undefined;
              const discountPct = getDiscountPercent(price, promoPrice);
              const formatNumber = (n: number) =>
                new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n);
              const oldPriceText = maxPrice
                ? `${formatNumber(price)} – ${formatMoney(maxPrice, currency)}`
                : formatMoney(price, currency);
              const newPriceText = promoMaxPrice
                ? `${formatNumber(promoPrice)} – ${formatMoney(promoMaxPrice, currency)}`
                : formatMoney(promoPrice, currency);
              const isPosterGraphic =
                service.id === 'affiches-pub' ||
                service.id === 'site-web-pro';

              if (isEventSpotlight) {
                return (
                  <article
                    key={service.id}
                    className={`${colSpan} relative bg-white text-[#061A5E] border border-[#F27D16]/30 overflow-hidden flex flex-col justify-between group shadow-md hover:shadow-2xl hover:shadow-[#061A5E]/12 transition-all duration-200`}
                  >
                    <div>
                      <div
                        className="h-1.5 w-full bg-gradient-to-r from-[#061A5E] via-[#F27D16] to-[#F7C600]"
                        aria-hidden="true"
                      />
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#061A5E]">
                        <SafeImage
                          src={service.imageUrl}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 md:p-8 pb-0">
                        <div className="flex items-center justify-between gap-4 text-xs text-[#061A5E]/65 mb-3">
                          <span className="font-mono tabular-nums font-semibold text-[#F27D16]">
                            {service.index}. ·{' '}
                            {service.id === 'decor-evenement'
                              ? 'Mariage, anniversaire, baptême & concert'
                              : 'Art, mariage, conférence & sport'}
                          </span>
                          <span>{service.turnaround}</span>
                        </div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#061A5E] leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#061A5E]/78 leading-relaxed">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs text-[#061A5E]/85">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#F27D16] font-bold mt-0.5">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mx-6 md:mx-8 mt-6 mb-6 md:mb-8 pt-5 border-t border-[#061A5E]/12 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="inline-block bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 tracking-wide">
                            PROMO -{discountPct}%
                          </span>
                          <span className="font-mono tabular-nums text-xs font-semibold text-red-600 line-through">
                            {oldPriceText}
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-2xl font-extrabold text-emerald-700">
                          {newPriceText}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectServiceToOrder(service)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold bg-[#061A5E] text-white hover:bg-[#0B43CC] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {service.id === 'decor-evenement'
                          ? 'Réserver un décor'
                          : 'Réserver un animateur'}
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              }

              if (isCorporateSpotlight) {
                return (
                  <article
                    key={service.id}
                    className={`${colSpan} relative bg-gradient-to-br from-[#061A5E] to-[#0B43CC] text-white border border-[#061A5E]/20 overflow-hidden flex flex-col justify-between group shadow-lg hover:shadow-2xl hover:shadow-[#061A5E]/20 transition-all duration-200`}
                  >
                    <div>
                      <div className="h-1 w-full haida-accent-bar" aria-hidden="true" />
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#041242]">
                        <SafeImage
                          src={service.imageUrl}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 md:p-8 pb-0">
                        <div className="flex items-center justify-between gap-4 text-xs text-blue-100/85 mb-3">
                          <span className="font-mono tabular-nums font-semibold text-[#F7C600]">
                            {service.index}. ·{' '}
                            {service.id === 'formation-ia'
                              ? 'Entreprises & équipes'
                              : 'Croissance & ventes'}
                          </span>
                          <span>{service.turnaround}</span>
                        </div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-white leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-blue-50/90 leading-relaxed">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs text-blue-50/95">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#F7C600] font-bold mt-0.5">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mx-6 md:mx-8 mt-6 mb-6 md:mb-8 pt-5 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="inline-block bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 tracking-wide border border-[#F7C600]/60">
                            PROMO -{discountPct}%
                          </span>
                          <span className="font-mono tabular-nums text-xs font-semibold text-red-300 line-through">
                            {oldPriceText}
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-2xl font-extrabold text-[#4ADE80]">
                          {newPriceText}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectServiceToOrder(service)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold bg-[#F7C600] text-[#061A5E] hover:bg-[#FFD324] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {service.id === 'formation-ia'
                          ? 'Réserver une formation IA'
                          : 'Lancer ma stratégie'}
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              }

              if (isAdSpotlight) {
                return (
                  <article
                    key={service.id}
                    className={`${colSpan} relative bg-[#061A5E] text-white border border-[#061A5E]/20 overflow-hidden flex flex-col justify-between group shadow-md hover:shadow-xl hover:shadow-[#061A5E]/15 transition-all duration-200`}
                  >
                    <div>
                      <div className="h-1 w-full haida-accent-bar" aria-hidden="true" />
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#041242]">
                        <SafeImage
                          src={service.imageUrl}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 md:p-8 pb-0">
                        <div className="flex items-center justify-between gap-4 text-xs text-blue-200/80 mb-3">
                          <span className="font-mono tabular-nums font-semibold text-[#F7C600]">
                            {service.index}.
                          </span>
                          <span>{service.turnaround}</span>
                        </div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-white leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-blue-100/85 leading-relaxed">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs text-blue-50/90">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#F7C600] font-bold mt-0.5">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mx-6 md:mx-8 mt-6 mb-6 md:mb-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="inline-block bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 tracking-wide border border-[#F7C600]/60">
                            PROMO -{discountPct}%
                          </span>
                          <span className="font-mono tabular-nums text-xs font-semibold text-red-300 line-through">
                            {oldPriceText}
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-2xl font-extrabold text-[#4ADE80]">
                          {newPriceText}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectServiceToOrder(service)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold bg-[#F7C600] text-[#061A5E] hover:bg-[#FFD324] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {service.id === 'pub-radio'
                          ? 'Commander une pub radio'
                          : 'Commander sur nos pages'}
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={service.id}
                  className={`${colSpan} relative bg-white border border-[#061A5E]/12 overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-xl hover:shadow-[#061A5E]/10 hover:-translate-y-0.5 transition-all duration-200`}
                >
                  <div
                    className="h-1 w-full haida-accent-bar origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                    aria-hidden="true"
                  />

                  <div>
                    <div
                      className={`w-full overflow-hidden border-b border-[#061A5E]/10 ${
                        isPosterGraphic
                          ? 'aspect-[16/9] bg-white p-2'
                          : 'aspect-[16/9] bg-[#061A5E]'
                      }`}
                    >
                      <SafeImage
                        src={service.imageUrl}
                        alt={service.title}
                        className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          isPosterGraphic ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>

                    <div className="p-6 md:p-8 pb-0">
                      <div className="flex items-center justify-between gap-4 text-xs text-[#061A5E]/55 mb-3">
                        <span className="font-mono tabular-nums font-semibold text-[#0B43CC]">
                          {service.index}.
                        </span>
                        <span>{service.turnaround}</span>
                      </div>

                      <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#061A5E] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#061A5E]/75 leading-relaxed max-w-xl">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-[#061A5E]/80">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#F27D16] font-bold mt-0.5">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mx-6 md:mx-8 mt-6 mb-6 md:mb-8 pt-5 border-t border-[#061A5E]/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-block bg-[#DC2626] text-white text-[10px] font-extrabold px-2 py-0.5 tracking-wide">
                          PROMO -{discountPct}%
                        </span>
                        <span className="font-mono tabular-nums text-xs font-semibold text-red-600 line-through">
                          {oldPriceText}
                        </span>
                      </div>
                      <span className="font-mono tabular-nums text-2xl font-extrabold text-emerald-700">
                        {newPriceText}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectServiceToOrder(service)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#061A5E] text-white hover:bg-[#0B43CC] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Commander
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
