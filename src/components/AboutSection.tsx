import { MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_PHONES,
  BRAND_SLOGAN,
  FEATURE_PORTRAIT_PHOTO,
  SECRETARY_PHONE,
  TEAM_ACTION_PHOTO,
  TEAM_PHOTO,
  toWhatsAppNumber,
} from '../lib/catalog';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onOpenChat: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Commande & brief précis',
    description:
      'Sélectionnez votre prestation, décrivez vos objectifs et validez le règlement directement depuis le formulaire sécurisé.',
  },
  {
    number: '02',
    title: 'Production & échanges directs',
    description:
      'Votre dossier est pris en charge par notre équipe. Suivez chaque étape dans votre espace client et discutez en direct via le chat.',
  },
  {
    number: '03',
    title: 'Validation & livraison finale',
    description:
      'Recevez les liens de livraison HD, les accès configurés ou la mise en ligne complète avec vos retouches incluses.',
  },
];

export function AboutSection({ onOpenChat }: AboutSectionProps) {
  return (
    <section id="a-propos" className="py-20 md:py-24 border-b border-[#061A5E]/10 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-4 items-start">
              <div className="border border-[#061A5E]/12 bg-white p-1.5 shadow-lg shadow-[#061A5E]/8">
                <SafeImage
                  src={TEAM_PHOTO}
                  alt="L’équipe HAÏDA VSL tenant une caméra lors d’une séance photo et tournage"
                  className="w-full h-auto block"
                />
              </div>
              <div className="border border-[#061A5E]/12 bg-white p-1.5 shadow-lg shadow-[#061A5E]/8 sm:mt-8">
                <SafeImage
                  src={TEAM_ACTION_PHOTO}
                  alt="Photographe HAÏDA VSL en action derrière la caméra avec l’équipe"
                  className="w-full h-auto block"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#F4F7FC] border border-[#061A5E]/12 p-3">
              <div className="sm:col-span-5 bg-white p-1 border border-[#061A5E]/10 shadow-md shadow-[#061A5E]/10">
                <SafeImage
                  src={FEATURE_PORTRAIT_PHOTO}
                  alt="Shooting extérieur lumineux au bord de la mer signé HAÏDA VSL"
                  className="w-full h-auto block"
                />
              </div>
              <div className="sm:col-span-7 space-y-1.5 px-1">
                <p className="text-[11px] font-semibold text-[#F27D16]">
                  Shooting &amp; image de marque
                </p>
                <p className="font-display text-base font-bold text-[#061A5E] leading-snug">
                  Des visuels naturels et lumineux qui vous mettent en valeur
                </p>
                <p className="text-xs text-[#061A5E]/75 leading-relaxed">
                  Portraits en extérieur, séances studio et contenus authentiques pour vos réseaux
                  et campagnes.
                </p>
              </div>
            </div>
            <div className="relative overflow-hidden bg-[#061A5E] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="absolute top-0 left-0 right-0 h-1 haida-accent-bar" aria-hidden="true" />
              <div className="pt-1">
                <p className="text-xs font-semibold text-[#F7C600]">{BRAND_SLOGAN}</p>
                <p className="text-xs text-blue-100 mt-1">Assistance directe &amp; devis rapide</p>
              </div>
              <div className="flex flex-col text-xs font-mono tabular-nums text-white gap-1 shrink-0 pt-1">
                {BRAND_PHONES.map((phone) => (
                  <a
                    key={phone}
                    href={`https://wa.me/${toWhatsAppNumber(phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F7C600] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                    <span>{phone}</span>
                  </a>
                ))}
                <a
                  href={`tel:${SECRETARY_PHONE.replace(/-/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F7C600] transition-colors pt-1 border-t border-white/15"
                >
                  <Phone className="w-3 h-3 text-[#F27D16]" />
                  <span className="font-sans text-[11px] text-blue-200">Secrétariat :</span>
                  <span>{SECRETARY_PHONE}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#F27D16] mb-2">Notre méthode</p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#061A5E]"
              style={{ textWrap: 'balance' }}
            >
              Une méthode simple, transparente et orientée résultats
            </h2>
            <div className="w-16 h-1 haida-accent-bar mt-4" aria-hidden="true" />
            <p className="mt-4 text-sm text-[#061A5E]/75 leading-relaxed max-w-xl">
              Chez HAÏDA VSL, chaque projet dispose d’un interlocuteur dédié, d’un calendrier clair
              et d’un espace client privé qui centralise vos commandes, factures et livrables.
            </p>

            <div className="mt-8 divide-y divide-[#061A5E]/15 border-t border-b border-[#061A5E]/15">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono tabular-nums text-sm text-[#0B43CC] font-bold">
                    {step.number}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-bold text-[#061A5E]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#061A5E]/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F4F7FC] border border-[#061A5E]/15 p-5">
              <div>
                <p className="font-display text-base font-bold text-[#061A5E]">
                  Une équipe terrain à votre écoute
                </p>
                <p className="mt-1 text-sm text-[#061A5E]/75 leading-relaxed">
                  Tournages, séances photo, montage et suivi de vos comptes sont réalisés avec
                  exigence et proximité.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenChat}
                className="px-5 py-2.5 text-xs font-semibold bg-[#061A5E] text-white hover:bg-[#0B43CC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Poser une question au support
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
