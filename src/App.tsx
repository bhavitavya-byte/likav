/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LikavSidebar, MainTab, AboutSubTab } from './components/LikavSidebar';
import { LikavTopNav } from './components/LikavTopNav';
import { SignInScreen, UserRole } from './components/SignInScreen';
import { HomeTab } from './components/HomeTab';
import { AboutUsTab } from './components/AboutUsTab';
import { ContactUsTab } from './components/ContactUsTab';
import { BookYourLawyerTab } from './components/BookYourLawyerTab';
import { BookAsLawyerTab } from './components/BookAsLawyerTab';
import { LawyerDashboardTab } from './components/LawyerDashboardTab';
import { ChargesTab } from './components/ChargesTab';
import { SearchNearLawyersTab } from './components/SearchNearLawyersTab';
import { JudicialBenchesTab } from './components/JudicialBenchesTab';
import { DocumentVaultTab } from './components/DocumentVaultTab';
import { CorporateDeskTab } from './components/CorporateDeskTab';
import { LegalRightsFaqTab } from './components/LegalRightsFaqTab';
import { ProBonoTab } from './components/ProBonoTab';
import { INDIAN_LANGUAGES, LanguageOption } from './data/languages';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [aboutSubTab, setAboutSubTab] = useState<AboutSubTab>('founder');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<LanguageOption>(INDIAN_LANGUAGES[0]);
  const [preselectedSpecialty, setPreselectedSpecialty] = useState<string>('Corporate Lawyer');
  const [preselectedLawyerId, setPreselectedLawyerId] = useState<string | undefined>(undefined);

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setUserRole(null);
    setActiveTab('home');
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSpecialtyForBooking = (specialtyName: string) => {
    setPreselectedSpecialty(specialtyName);
    setPreselectedLawyerId(undefined);
    setActiveTab('book-lawyer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDirectBooking = (lawyerId?: string) => {
    setPreselectedLawyerId(lawyerId);
    setActiveTab('book-lawyer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show Sign In (As a Lawyer / As a Client) when opening the app
  if (!userRole) {
    return <SignInScreen onSelectRole={handleSelectRole} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans selection:bg-white selection:text-black">
      {/* 1. Sidebar filtered to role-relevant tabs */}
      <LikavSidebar
        userRole={userRole}
        onSignOut={handleSignOut}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        aboutSubTab={aboutSubTab}
        onSelectAboutSubTab={setAboutSubTab}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      {/* 2. Main Application Canvas */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar with Language Selector & Role Actions */}
        <LikavTopNav
          userRole={userRole}
          onSignOut={handleSignOut}
          currentLanguage={currentLanguage}
          onSelectLanguage={setCurrentLanguage}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
          onNavigateTab={setActiveTab}
        />

        {/* Tab Content Display */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
          {/* Home Tab */}
          {activeTab === 'home' && (
            <HomeTab
              userRole={userRole}
              onNavigateTab={setActiveTab}
              onSelectSpecialtyForBooking={handleSelectSpecialtyForBooking}
              currentLanguage={currentLanguage}
            />
          )}

          {/* Charges Tab */}
          {activeTab === 'charges' && (
            <ChargesTab
              userRole={userRole}
              onBookSpecialist={handleSelectSpecialtyForBooking}
              onNavigateTab={setActiveTab}
            />
          )}

          {/* Client-Relevant Tabs */}
          {userRole === 'client' && activeTab === 'search-near' && (
            <SearchNearLawyersTab onDirectBook={handleDirectBooking} />
          )}

          {userRole === 'client' && activeTab === 'book-lawyer' && (
            <BookYourLawyerTab
              preselectedSpecialty={preselectedSpecialty}
              preselectedLawyerId={preselectedLawyerId}
            />
          )}

          {userRole === 'client' && activeTab === 'corporate' && (
            <CorporateDeskTab onDirectIntake={() => handleDirectBooking()} />
          )}

          {userRole === 'client' && activeTab === 'pro-bono' && <ProBonoTab />}

          {/* Lawyer-Relevant Tabs */}
          {userRole === 'lawyer' && activeTab === 'register-lawyer' && (
            <BookAsLawyerTab onOpenDashboard={() => setActiveTab('lawyer-dashboard')} />
          )}

          {userRole === 'lawyer' && activeTab === 'lawyer-dashboard' && (
            <LawyerDashboardTab
              onNavigateToRegister={() => setActiveTab('register-lawyer')}
            />
          )}

          {/* Shared Institutional / Info Tabs */}
          {activeTab === 'benches' && <JudicialBenchesTab />}

          {activeTab === 'vault' && <DocumentVaultTab />}

          {activeTab === 'faq' && (
            <LegalRightsFaqTab currentLanguage={currentLanguage} />
          )}

          {activeTab === 'about' && (
            <AboutUsTab
              subTab={aboutSubTab}
              onSelectSubTab={setAboutSubTab}
            />
          )}

          {activeTab === 'contact' && <ContactUsTab />}
        </main>

        {/* Minimalist Black and White Sovereign Footer */}
        <footer className="border-t border-white/10 bg-black py-8 px-6 text-xs text-white/50">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-white/80">
              <span className="font-serif font-bold text-white text-sm tracking-wider">LIKAV</span>
              <span>· Sovereign Legal Representation &amp; Advocate Verification</span>
            </div>

            <div className="text-[11px] text-white/40 font-mono">
              © 2026 Likav Legal Network. All Rights Reserved. Flat ₹2,000 Introductory Launch Fee.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
