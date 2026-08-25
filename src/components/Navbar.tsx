import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Bookmark, 
  Compass, 
  User, 
  Menu, 
  X, 
  Palette, 
  ShieldCheck, 
  HelpCircle,
  Mail,
  Home
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, extraData?: any) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  savedCount: number;
  wardrobeCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  user,
  onOpenAuth,
  savedCount,
  wardrobeCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'ai-stylist', label: 'AI Stylist', icon: Sparkles, highlight: true },
    { id: 'style-discovery', label: 'Style Discovery', icon: Compass },
    { id: 'color-assistant', label: 'Color Assistant', icon: Palette },
    { id: 'wardrobe', label: 'My Wardrobe', icon: Layers, badge: wardrobeCount },
    { id: 'saved-outfits', label: 'Saved Outfits', icon: Bookmark, badge: savedCount },
  ];

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#09090b]/85 border-b border-zinc-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <button 
            id="nav-brand-btn"
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 via-indigo-600 to-purple-400 flex items-center justify-center shadow-md shadow-violet-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-brand font-bold text-lg tracking-wider text-white flex items-center gap-1.5">
                REVYNS
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30">AI</span>
              </span>
              <span className="text-[10px] text-zinc-400 -mt-1 font-mono tracking-tight">revyns.com</span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 pl-4 border-l border-zinc-800">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs tracking-wide uppercase font-semibold transition-colors flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-white bg-zinc-800/80 shadow-inner' 
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-violet-400' : 'text-zinc-400'}`} />
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-violet-500/20 text-violet-300 border border-violet-500/30">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Side Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* User Profile / Guest state */}
          <button
            id="nav-profile-btn"
            onClick={() => user ? handleNavClick('profile') : onOpenAuth()}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              currentView === 'profile'
                ? 'border-violet-500/50 bg-violet-950/30 text-white'
                : 'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5 text-zinc-400" />
            <span>{user ? (user.isGuest ? 'Guest' : user.name.split(' ')[0]) : 'Log In'}</span>
          </button>

          {/* Primary CTA */}
          <button
            id="nav-try-stylist-cta"
            onClick={() => handleNavClick('ai-stylist')}
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-95 shadow-lg shadow-violet-600/25 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-200 animate-pulse" />
            <span>Try AI Stylist</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            id="mobile-try-stylist-btn"
            onClick={() => handleNavClick('ai-stylist')}
            className="px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider text-white bg-violet-600 flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3" />
            <span>Try AI</span>
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-zinc-800 bg-[#09090b] px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider ${
                    isActive 
                      ? 'bg-violet-950/50 text-violet-300 border border-violet-500/30' 
                      : 'bg-zinc-900/50 text-zinc-300 hover:bg-zinc-800'
                  }`}
                >
                  <Icon className="w-4 h-4 text-violet-400" />
                  <span className="truncate">{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="ml-auto px-1.5 py-0.2 rounded-full text-[10px] bg-violet-500/20 text-violet-300">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Additional Links in Mobile Drawer */}
          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
            <button 
              id="mobile-link-profile"
              onClick={() => handleNavClick('profile')} 
              className="flex items-center gap-1.5 hover:text-white"
            >
              <User className="w-3.5 h-3.5" />
              <span>{user ? user.name : 'Account / Sign In'}</span>
            </button>
            <button 
              id="mobile-link-faq"
              onClick={() => handleNavClick('faq')} 
              className="hover:text-white flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FAQ</span>
            </button>
            <button 
              id="mobile-link-privacy"
              onClick={() => handleNavClick('privacy')} 
              className="hover:text-white flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
