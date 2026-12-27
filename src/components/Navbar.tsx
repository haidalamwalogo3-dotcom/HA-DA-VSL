import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO } from '../lib/catalog';
import { useAuth } from './AuthContext';
import { SantaHat } from './FestiveDecor';

interface NavbarProps {
  activeView: 'home' | 'portal';
  onNavigateHome: (sectionId?: string) => void;
  onOpenPortal: () => void;
  onOpenChat: () => void;
}

export function Navbar({
  activeView,
  onNavigateHome,
  onOpenPortal,
  onOpenChat,
}: NavbarProps) {
  const { user, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#061A5E]/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleLink('top')}
          aria-label="HAÏDA VSL — Retour en haut"
          className="whitespace-nowrap shrink-0 cursor-pointer flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B43CC]"
        >
          <span className="relative inline-flex items-center">
            <SantaHat className="no-print absolute -top-2.5 -left-2.5 w-6 h-5 md:w-7 md:h-6 -rotate-12 pointer-events-none z-10 drop-shadow-sm" />
            <img
              src={BRAND_LOGO}
              alt="HAÏDA VSL — Innover · Créer · Réussir"
              className="h-10 md:h-12 w-auto object-contain mix-blend-multiply"
            />
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#061A5E]/75">
          <button
            type="button"
            onClick={() => handleLink('services')}
            className="hover:text-[#0B43CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLink('catalogue')}
            className="hover:text-[#0B43CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleLink('commander')}
            className="hover:text-[#0B43CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Commander
          </button>
          <button
            type="button"
            onClick={() => handleLink('a-propos')}
            className="hover:text-[#0B43CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            À propos
          </button>
          <button
            type="button"
            onClick={onOpenChat}
            className="hover:text-[#0B43CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Support
          </button>
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenPortal}
            className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B43CC] ${
              activeView === 'portal'
                ? 'bg-[#F7C600] text-[#061A5E]'
                : 'bg-[#061A5E] text-white hover:bg-[#0B43CC]'
            }`}
          >
            {user ? (isAdmin ? 'Admin' : 'Espace client') : 'Espace client'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="md:hidden p-2 text-[#061A5E] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#061A5E]/10 bg-white px-5 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleLink('services')}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#061A5E] border-b border-[#061A5E]/10"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLink('catalogue')}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#061A5E] border-b border-[#061A5E]/10"
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleLink('commander')}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#061A5E] border-b border-[#061A5E]/10"
          >
            Commander
          </button>
          <button
            type="button"
            onClick={() => handleLink('a-propos')}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#061A5E] border-b border-[#061A5E]/10"
          >
            À propos
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenChat();
            }}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#061A5E] border-b border-[#061A5E]/10"
          >
            Support en direct
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPortal();
            }}
            className="mt-2 w-full py-3 text-sm font-semibold bg-[#061A5E] text-white"
          >
            {user ? (isAdmin ? 'Admin' : 'Espace client') : 'Espace client'}
          </button>
        </div>
      )}
    </header>
  );
}
