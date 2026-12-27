/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AuthProvider } from './components/AuthContext';
import { ChatWidget } from './components/ChatWidget';
import { ClientPortal } from './components/ClientPortal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FestiveSparklesOverlay, FestiveTopBanner } from './components/FestiveDecor';
import { Footer } from './components/Footer';
import { HeroAndServices } from './components/HeroAndServices';
import { Navbar } from './components/Navbar';
import { OrderCheckout } from './components/OrderCheckout';
import { PortfolioCatalog } from './components/PortfolioCatalog';
import { SERVICES } from './lib/catalog';
import { Currency, ServiceCategory, ServiceOffer } from './lib/types';

function HaidaApp() {
  const [activeView, setActiveView] = useState<'home' | 'portal'>('home');
  const [currency] = useState<Currency>('XOF');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [prefillTitle, setPrefillTitle] = useState<string>('');
  const [chatOpen, setChatOpen] = useState(false);
  const [portfolioRefreshKey, setPortfolioRefreshKey] = useState(0);

  const scrollToSection = (sectionId?: string) => {
    setActiveView('home');
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleSelectServiceToOrder = (service: ServiceOffer, prefill = '') => {
    setSelectedServiceId(service.id);
    setPrefillTitle(prefill);
    scrollToSection('commander');
  };

  const handleOrderSimilar = (category: ServiceCategory, referenceTitle: string) => {
    const match = SERVICES.find((s) => s.category === category) || SERVICES[0];
    setSelectedServiceId(match.id);
    setPrefillTitle(referenceTitle);
    scrollToSection('commander');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#061A5E]">
      <FestiveSparklesOverlay />
      <FestiveTopBanner />
      <Navbar
        activeView={activeView}
        onNavigateHome={scrollToSection}
        onOpenPortal={() => {
          setActiveView('portal');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenChat={() => setChatOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'portal' ? (
          <ClientPortal
            onBackHome={() => scrollToSection('top')}
            onOpenChat={() => setChatOpen(true)}
            onPortfolioChanged={() => setPortfolioRefreshKey((k) => k + 1)}
          />
        ) : (
          <>
            <HeroAndServices
              currency={currency}
              onSelectServiceToOrder={handleSelectServiceToOrder}
              onScrollToCatalog={() => scrollToSection('catalogue')}
            />
            <PortfolioCatalog
              refreshKey={portfolioRefreshKey}
              onOrderSimilar={handleOrderSimilar}
            />
            <OrderCheckout
              currency={currency}
              selectedServiceId={selectedServiceId}
              onSelectServiceId={setSelectedServiceId}
              prefillTitle={prefillTitle}
              onOpenPortal={() => {
                setActiveView('portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <AboutSection onOpenChat={() => setChatOpen(true)} />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={scrollToSection}
        onOpenPortal={() => {
          setActiveView('portal');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenChat={() => setChatOpen(true)}
      />

      <ChatWidget isOpen={chatOpen} onToggle={setChatOpen} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <HaidaApp />
      </AuthProvider>
    </ErrorBoundary>
  );
}
