import React from 'react';
import {
  Home,
  Users,
  Phone,
  UserCheck,
  Briefcase,
  ChevronRight,
  ShieldCheck,
  Tag,
  MapPin,
  Landmark,
  FileText,
  Building,
  HelpCircle,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import likavLogoImg from '../assets/likav_logo.jpg';
import { UserRole } from './SignInScreen';

export type MainTab =
  | 'home'
  | 'about'
  | 'charges'
  | 'search-near'
  | 'book-lawyer'
  | 'register-lawyer'
  | 'lawyer-dashboard'
  | 'benches'
  | 'vault'
  | 'corporate'
  | 'faq'
  | 'pro-bono'
  | 'contact';

export type AboutSubTab = 'founder' | 'team';

interface LikavSidebarProps {
  userRole: UserRole;
  onSignOut: () => void;
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  aboutSubTab: AboutSubTab;
  onSelectAboutSubTab: (subTab: AboutSubTab) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const LikavSidebar: React.FC<LikavSidebarProps> = ({
  userRole,
  onSignOut,
  activeTab,
  onSelectTab,
  aboutSubTab,
  onSelectAboutSubTab,
  isMobileOpen,
  onCloseMobile,
}) => {
  const isLawyer = userRole === 'lawyer';
  const isClient = userRole === 'client';

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-72 bg-[#080808] border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Brand Header with Uploaded Likav Logo */}
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-black/50 shrink-0">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-white/20 bg-black shrink-0 flex items-center justify-center p-0.5 shadow-md">
              <img
                src={likavLogoImg}
                alt="Likav Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-xl font-bold tracking-wider font-serif text-white">
                Likav
              </div>
              <div className="text-[10px] text-white/50 tracking-widest uppercase font-mono">
                {isLawyer ? 'Lawyer Portal' : 'Client Portal'}
              </div>
            </div>
          </div>

          {/* Scrollable Navigation Links (Filtered by Role) */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1 text-xs font-medium">
            {/* Primary Core Group */}
            <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 px-3 py-1">
              {isLawyer ? 'Advocate Workspace' : 'Client Workspace'}
            </div>

            {/* 1. Home Tab (Both Roles) */}
            <button
              onClick={() => {
                onSelectTab('home');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'home'
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="flex-1">Home</span>
            </button>

            {/* Client-Relevant Core Tabs */}
            {isClient && (
              <>
                <button
                  onClick={() => {
                    onSelectTab('search-near');
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                    activeTab === 'search-near'
                      ? 'bg-white text-black font-semibold shadow-xs'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="flex-1">Search Your Near Lawyers</span>
                </button>

                <button
                  onClick={() => {
                    onSelectTab('book-lawyer');
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                    activeTab === 'book-lawyer'
                      ? 'bg-white text-black font-semibold shadow-xs'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span className="flex-1">Book Your Lawyer</span>
                  <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-white/10 text-white/70">
                    Google Form
                  </span>
                </button>
              </>
            )}

            {/* Lawyer-Relevant Core Tabs */}
            {isLawyer && (
              <>
                <button
                  onClick={() => {
                    onSelectTab('register-lawyer');
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                    activeTab === 'register-lawyer'
                      ? 'bg-white text-black font-semibold shadow-xs'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span className="flex-1">Register As Lawyer</span>
                  <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-white/10 text-white/70">
                    Google Form
                  </span>
                </button>

                <button
                  onClick={() => {
                    onSelectTab('lawyer-dashboard');
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                    activeTab === 'lawyer-dashboard'
                      ? 'bg-white text-black font-semibold shadow-xs'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  <span className="flex-1">Lawyer Dashboard</span>
                </button>
              </>
            )}

            {/* Charges Tab (Both Roles) */}
            <button
              onClick={() => {
                onSelectTab('charges');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'charges'
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Tag className="w-4 h-4 shrink-0" />
              <span className="flex-1">Charges</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white/80">
                ₹2,000/hr
              </span>
            </button>

            {/* Legal Services & Jurisdictions Group */}
            <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 px-3 pt-3 pb-1">
              Institutions &amp; Tools
            </div>

            <button
              onClick={() => {
                onSelectTab('benches');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'benches'
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Landmark className="w-4 h-4 shrink-0" />
              <span className="flex-1">Judicial Benches</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('vault');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'vault'
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span className="flex-1">Document Vault</span>
            </button>

            {isClient && (
              <button
                onClick={() => {
                  onSelectTab('corporate');
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                  activeTab === 'corporate'
                    ? 'bg-white text-black font-semibold shadow-xs'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Building className="w-4 h-4 shrink-0" />
                <span className="flex-1">Corporate Retainer Desk</span>
              </button>
            )}

            <button
              onClick={() => {
                onSelectTab('faq');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'faq'
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span className="flex-1">Legal Rights &amp; FAQ</span>
            </button>

            {isClient && (
              <button
                onClick={() => {
                  onSelectTab('pro-bono');
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                  activeTab === 'pro-bono'
                    ? 'bg-white text-black font-semibold shadow-xs'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <HeartHandshake className="w-4 h-4 shrink-0" />
                <span className="flex-1">Pro Bono Legal Aid</span>
              </button>
            )}

            {/* About & Contact */}
            <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 px-3 pt-3 pb-1">
              About &amp; Office
            </div>

            <div>
              <button
                onClick={() => onSelectTab('about')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                  activeTab === 'about'
                    ? 'bg-white/10 text-white font-semibold border border-white/15'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>About Us</span>
                </div>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${activeTab === 'about' ? 'rotate-90' : ''}`}
                />
              </button>

              {activeTab === 'about' && (
                <div className="ml-5 pl-3 border-l border-white/15 my-1 space-y-1 animate-in fade-in duration-150">
                  <button
                    onClick={() => {
                      onSelectTab('about');
                      onSelectAboutSubTab('founder');
                      onCloseMobile();
                    }}
                    className={`w-full text-left py-1.5 px-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      aboutSubTab === 'founder'
                        ? 'text-white font-semibold bg-white/10'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Founder Desk (Bhavitavya Singh)
                  </button>
                  <button
                    onClick={() => {
                      onSelectTab('about');
                      onSelectAboutSubTab('team');
                      onCloseMobile();
                    }}
                    className={`w-full text-left py-1.5 px-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      aboutSubTab === 'team'
                        ? 'text-white font-semibold bg-white/10'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Team Members
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                onSelectTab('contact');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer text-left ${
                activeTab === 'contact'
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="flex-1">Contact Us</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer with Sign Out / Switch Role */}
        <div className="p-3 border-t border-white/10 text-[10px] text-white/50 bg-black/60 shrink-0 space-y-2.5">
          <div>
            <div className="flex items-center gap-1.5 text-white/70">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>Signed in as {isLawyer ? 'Lawyer' : 'Client'}</span>
            </div>
            <div className="font-mono text-white/40 mt-0.5">
              Introductory Launch Rate: ₹2,000/hr
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              onSignOut();
            }}
            className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-white/80 hover:text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Role / Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
