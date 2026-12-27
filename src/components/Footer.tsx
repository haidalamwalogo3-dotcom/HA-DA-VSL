import { MessageCircle, Phone, Sparkles } from 'lucide-react';
import {
  ADMIN_EMAIL,
  BRAND_LOGO,
  BRAND_PHONES,
  BRAND_SLOGAN,
  SECRETARY_PHONE,
  toWhatsAppNumber,
} from '../lib/catalog';
import { FestiveGarland, SantaHat } from './FestiveDecor';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenPortal: () => void;
  onOpenChat: () => void;
}

export function Footer({ onNavigateHome, onOpenPortal, onOpenChat }: FooterProps) {
  return (
    <footer className="no-print bg-[#061A5E] text-white">
      <div className="h-1 bg-gradient-to-r from-[#0B43CC] via-[#F27D16] to-[#F7C600]" aria-hidden="true" />
      <FestiveGarland />
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 pb-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="relative inline-block bg-white px-3 py-2">
            <SantaHat className="no-print absolute -top-3 -left-2.5 w-6 h-5 -rotate-12 pointer-events-none z-10 drop-shadow-sm" />
            <img
              src={BRAND_LOGO}
              alt="HAÏDA VSL — Innover · Créer · Réussir"
              className="h-11 w-auto object-contain block"
            />
          </div>
          <p className="mt-3 text-xs font-semibold text-[#F7C600]">{BRAND_SLOGAN}</p>
          <p className="mt-3 text-sm text-blue-100/80 max-w-sm leading-relaxed">
            Studio digital et production audiovisuelle. Monétisation TikTok, Facebook et YouTube,
            publicité radio et sur nos pages, stratégies marketing, formations IA, décoration et
            animation de cérémonies, shooting photo, affiches, sites web, apps et tournage de clips.
          </p>
          <div className="mt-4 space-y-2 text-xs text-blue-100">
            <a
              href={`https://wa.me/${toWhatsAppNumber(SECRETARY_PHONE)}?text=${encodeURIComponent('Bonjour Secrétariat HAÏDA VSL, je souhaite passer une commande.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-3 py-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Commandes WhatsApp · Secrétariat :</span>
              <span className="font-mono tabular-nums">{SECRETARY_PHONE}</span>
            </a>
            <p className="pt-1">Contact direct · {ADMIN_EMAIL}</p>
            <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums text-[#F7C600]">
              {BRAND_PHONES.map((phone) => (
                <a
                  key={phone}
                  href={`https://wa.me/${toWhatsAppNumber(phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                  {phone}
                </a>
              ))}
            </div>
            <p>
              <a
                href={`tel:${SECRETARY_PHONE.replace(/-/g, '')}`}
                className="inline-flex items-center gap-1.5 text-blue-100 hover:text-[#F7C600] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F27D16]" />
                <span>Appeler le Secrétariat :</span>
                <span className="font-mono tabular-nums text-white font-semibold">
                  {SECRETARY_PHONE}
                </span>
              </a>
            </p>
          </div>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <p className="font-semibold text-[#F7C600] mb-3">Navigation</p>
          <button
            type="button"
            onClick={() => onNavigateHome('services')}
            className="block text-blue-100/85 hover:text-white transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('catalogue')}
            className="block text-blue-100/85 hover:text-white transition-colors cursor-pointer"
          >
            Catalogue de réalisations
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('commander')}
            className="block text-blue-100/85 hover:text-white transition-colors cursor-pointer"
          >
            Passer une commande
          </button>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <p className="font-semibold text-[#F7C600] mb-3">Accompagnement</p>
          <button
            type="button"
            onClick={onOpenPortal}
            className="block text-blue-100/85 hover:text-white transition-colors cursor-pointer"
          >
            Espace client sécurisé
          </button>
          <button
            type="button"
            onClick={onOpenChat}
            className="block text-blue-100/85 hover:text-white transition-colors cursor-pointer"
          >
            Chat support en direct
          </button>
          <p className="text-blue-200/70 text-xs pt-2">
            Lundi – Samedi · 09h00 à 20h00 (GMT)
          </p>
        </div>
      </div>

      <div className="border-t border-[#F7C600]/35 bg-[#7F1D1D]/85">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-3 flex items-center justify-center gap-2 text-center">
          <Sparkles className="w-3.5 h-3.5 text-[#F7C600] shrink-0 haida-star-pulse" aria-hidden="true" />
          <p className="text-xs font-medium text-white">
            🎄 Joyeuses Fêtes !{' '}
            <strong className="text-[#FDE047]">HAÏDA VSL</strong> vous souhaite une bonne et
            heureuse année 2027 🎉
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-blue-200/75">
          <span>© {new Date().getFullYear()} HAÏDA VSL. Tous droits réservés.</span>
          <span>Paiements sécurisés · Suivi client dédié</span>
        </div>
      </div>
    </footer>
  );
}
