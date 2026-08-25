import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Bookmark, 
  Sliders, 
  Share2, 
  Sparkles, 
  MessageSquare, 
  Check, 
  Tag, 
  Copy, 
  Palette,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import { OutfitRecommendation } from '../types';

interface OutfitDetailsViewProps {
  outfit: OutfitRecommendation;
  onBack: () => void;
  onCustomize: (outfit: OutfitRecommendation) => void;
  onSaveOutfit: (outfit: OutfitRecommendation) => void;
  isSaved: boolean;
  onOpenChat: (outfit: OutfitRecommendation) => void;
  onGenerateSimilar: (outfit: OutfitRecommendation) => void;
}

export const OutfitDetailsView: React.FC<OutfitDetailsViewProps> = ({
  outfit,
  onBack,
  onCustomize,
  onSaveOutfit,
  isSaved,
  onOpenChat,
  onGenerateSimilar
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const handleCopyShare = () => {
    const url = window.location.origin;
    navigator.clipboard.writeText(`${url} - Outfit: ${outfit.name} on Revyns AI Stylist`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Navigation & Header Actions */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <button
          id="outfit-details-back-btn"
          onClick={onBack}
          className="text-xs text-zinc-400 hover:text-white flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            id="details-share-btn"
            onClick={() => setShowShareModal(true)}
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
            title="Share Outfit"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            id="details-save-btn"
            onClick={() => onSaveOutfit(outfit)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
              isSaved
                ? 'bg-violet-950/60 border-violet-500 text-violet-300'
                : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:text-white hover:border-zinc-500'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-violet-400 text-violet-400' : ''}`} />
            <span>{isSaved ? 'Saved in Wardrobe' : 'Save Outfit'}</span>
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Big Visual Presentation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-zinc-700 bg-zinc-950 shadow-2xl group">
            <img
              src={outfit.imageUrl}
              alt={outfit.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            
            {/* Style Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-zinc-700/70 text-xs font-mono text-zinc-200">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span>{outfit.style}</span>
            </div>

            {/* Colors */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {outfit.colorSwatches.map((hex, i) => (
                  <span
                    key={i}
                    className="w-4 h-4 rounded-full border border-white/30 shadow-md"
                    style={{ backgroundColor: hex }}
                    title={outfit.colors[i] || hex}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-zinc-400 uppercase">
                {outfit.occasion}
              </span>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="grid grid-cols-2 gap-3">
            <button
              id="details-customize-btn"
              onClick={() => onCustomize(outfit)}
              className="px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 transition-all"
            >
              <Sliders className="w-4 h-4" />
              <span>Customize Pieces</span>
            </button>

            <button
              id="details-chat-stylist-btn"
              onClick={() => onOpenChat(outfit)}
              className="px-4 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold border border-zinc-700 flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-violet-400" />
              <span>Ask AI Stylist</span>
            </button>
          </div>
        </div>

        {/* Right Column: In-depth Breakdown */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Title & Context */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-violet-950/60 text-violet-300 border border-violet-800/40">
                Revyns Curated Look
              </span>
              <span className="text-[10px] uppercase font-mono text-zinc-500">
                {outfit.occasion}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl text-white font-normal">
              {outfit.name}
            </h1>

            <p className="text-sm text-zinc-300 leading-relaxed pt-1">
              {outfit.explanation}
            </p>
          </div>

          {/* Why This Outfit Works Section */}
          <div className="bg-[#0e0e12] border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-violet-400">
              <Zap className="w-4 h-4" />
              <h3 className="text-xs uppercase font-bold tracking-wider font-mono">
                Why This Outfit Works
              </h3>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {outfit.whyItWorks}
            </p>
          </div>

          {/* Individual Garment Breakdown */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase font-bold tracking-wider font-mono text-zinc-400">
              Garment Itemization
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              
              {/* Top */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                  Top
                </span>
                <p className="text-xs font-semibold text-white">
                  {outfit.items.top}
                </p>
              </div>

              {/* Bottom */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                  Bottom
                </span>
                <p className="text-xs font-semibold text-white">
                  {outfit.items.bottom}
                </p>
              </div>

              {/* Outerwear */}
              {outfit.items.outerwear && (
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                    Outerwear
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {outfit.items.outerwear}
                  </p>
                </div>
              )}

              {/* Shoes */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                  Footwear
                </span>
                <p className="text-xs font-semibold text-white">
                  {outfit.items.shoes}
                </p>
              </div>

              {/* Accessories */}
              {outfit.items.accessories && (
                <div className="sm:col-span-2 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                    Accessories & Accents
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {outfit.items.accessories}
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Tags */}
          {outfit.tags && outfit.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {outfit.tags.map((tag, idx) => (
                <span key={idx} className="text-[11px] px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-zinc-500" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          )}

          {/* Secondary Actions */}
          <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center gap-3">
            <button
              id="details-gen-similar-btn"
              onClick={() => onGenerateSimilar(outfit)}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-700 flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span>Generate Similar Looks</span>
            </button>
          </div>

        </div>

      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0e0e12] border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <h3 className="text-lg font-bold text-white font-brand">Share this Outfit</h3>
            <p className="text-xs text-zinc-400">
              Share "{outfit.name}" styling formula with friends or save it to your vision board.
            </p>

            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-between text-xs text-zinc-300 font-mono">
              <span className="truncate mr-2">revyns.com/outfit/{outfit.id}</span>
              <button
                id="copy-share-url-btn"
                onClick={handleCopyShare}
                className="px-3 py-1 rounded bg-violet-600 hover:bg-violet-500 text-white font-sans text-xs flex items-center gap-1"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <button
              id="close-share-modal-btn"
              onClick={() => setShowShareModal(false)}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
