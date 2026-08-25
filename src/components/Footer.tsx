import React from 'react';
import { Sparkles, Shield, Mail, Compass, HelpCircle, Heart, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#08080a] border-t border-zinc-800 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-md shadow-violet-500/20">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-brand font-bold text-xl tracking-wider text-white">REVYNS</span>
            </div>
            
            <p className="text-zinc-300 font-medium text-base">
              "Find Your Style. Powered by AI."
            </p>
            
            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              Your AI-powered personal fashion stylist. Revyns combines vision intelligence with intentional wardrobe curation to help you discover confident, wearable outfit combinations.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-zinc-500 font-mono">
              <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                AI Vision Online
              </span>
              <span>revyns.com</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-200">Explore App</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  id="footer-link-stylist" 
                  onClick={() => onNavigate('ai-stylist')} 
                  className="hover:text-violet-400 transition-colors flex items-center gap-1 group"
                >
                  <span>AI Stylist</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-discovery" 
                  onClick={() => onNavigate('style-discovery')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  Style Discovery
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-color" 
                  onClick={() => onNavigate('color-assistant')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  Color Assistant
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-wardrobe" 
                  onClick={() => onNavigate('wardrobe')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  Virtual Wardrobe
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-saved" 
                  onClick={() => onNavigate('saved-outfits')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  Saved Outfits
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-200">About & Ethics</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  id="footer-link-about" 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  About Revyns
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-contact" 
                  onClick={() => onNavigate('contact')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  Contact & Support
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-faq" 
                  onClick={() => onNavigate('faq')} 
                  className="hover:text-violet-400 transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-privacy" 
                  onClick={() => onNavigate('privacy')} 
                  className="hover:text-violet-400 transition-colors flex items-center gap-1"
                >
                  <span>Privacy Policy</span>
                  <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1 py-0.2 rounded">Zero-Retention</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Ethical AI Pledge */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-200">Ethical Fashion AI</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We never perform body-shaming, attractiveness scoring, or unrequested gender assumptions. All recommendations celebrate individual style and clothing harmony.
            </p>
            <div className="p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-[11px] text-zinc-400 flex items-start gap-2">
              <Shield className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
              <span>Photos are processed transiently with end-to-end user deletion rights.</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 Revyns. All rights reserved. revyns.com</p>
          <div className="flex items-center gap-4">
            <button id="footer-bottom-privacy" onClick={() => onNavigate('privacy')} className="hover:text-zinc-300">
              Privacy
            </button>
            <span>•</span>
            <button id="footer-bottom-terms" onClick={() => onNavigate('about')} className="hover:text-zinc-300">
              Terms
            </button>
            <span>•</span>
            <button id="footer-bottom-faq" onClick={() => onNavigate('faq')} className="hover:text-zinc-300">
              FAQ
            </button>
            <span>•</span>
            <button id="footer-bottom-contact" onClick={() => onNavigate('contact')} className="hover:text-zinc-300">
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
