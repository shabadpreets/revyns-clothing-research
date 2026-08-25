import React, { useState } from 'react';
import { 
  Bookmark, 
  Trash2, 
  Eye, 
  Sliders, 
  Share2, 
  Sparkles, 
  ArrowRight, 
  Filter,
  Tag
} from 'lucide-react';
import { OutfitRecommendation } from '../types';

interface SavedOutfitsViewProps {
  savedOutfits: OutfitRecommendation[];
  onRemoveSavedOutfit: (id: string) => void;
  onViewOutfitDetails: (outfit: OutfitRecommendation) => void;
  onCustomizeOutfit: (outfit: OutfitRecommendation) => void;
  onNavigateToStylist: () => void;
}

export const SavedOutfitsView: React.FC<SavedOutfitsViewProps> = ({
  savedOutfits,
  onRemoveSavedOutfit,
  onViewOutfitDetails,
  onCustomizeOutfit,
  onNavigateToStylist
}) => {
  const [filterOccasion, setFilterOccasion] = useState<string>('All');

  const filtered = filterOccasion === 'All'
    ? savedOutfits
    : savedOutfits.filter(o => o.occasion.toLowerCase() === filterOccasion.toLowerCase());

  const occasions: string[] = ['All', ...Array.from(new Set<string>(savedOutfits.map(o => o.occasion)))];

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-6 text-left">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Curated Collection ({savedOutfits.length})</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
            Saved Outfits
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl">
            Your personal digital lookbook. Revisit recommended outfits, make quick adjustments, or view garment items for your next occasion.
          </p>
        </div>

        {savedOutfits.length > 0 && (
          <button
            id="saved-to-stylist-btn"
            onClick={onNavigateToStylist}
            className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/25"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate New Look</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      {savedOutfits.length > 0 && occasions.length > 2 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-left">
          <span className="text-xs text-zinc-500 font-mono flex items-center gap-1 mr-2">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>
          {occasions.map((occ) => (
            <button
              key={occ}
              id={`filter-occ-${occ.toLowerCase()}`}
              onClick={() => setFilterOccasion(occ)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                filterOccasion === occ
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      )}

      {/* Outfits Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center space-y-5 bg-[#0e0e12] border border-zinc-800 rounded-3xl p-8 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
            <Bookmark className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-white font-brand">No Saved Outfits Yet</h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              When you generate style recommendations or customize looks with the AI Stylist, save your favorites here to build your personal lookbook.
            </p>
          </div>
          <button
            id="empty-saved-stylist-cta"
            onClick={onNavigateToStylist}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-xl shadow-violet-600/30"
          >
            <Sparkles className="w-4 h-4 text-violet-200" />
            <span>Launch Revyns AI Stylist</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((outfit) => (
            <div
              key={outfit.id}
              id={`saved-card-${outfit.id}`}
              className="bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col group transition-all"
            >
              
              {/* Visual image */}
              <div className="relative aspect-[4/5] bg-zinc-950 overflow-hidden">
                <img
                  src={outfit.imageUrl}
                  alt={outfit.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent"></div>
                
                {/* Style badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-zinc-700/60 text-[10px] uppercase tracking-wider font-mono text-violet-300">
                  {outfit.style}
                </div>

                {/* Swatches */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/70 backdrop-blur-md border border-zinc-700/60">
                  {outfit.colorSwatches.map((hex, i) => (
                    <span
                      key={i}
                      className="w-3 h-3 rounded-full border border-black/40 shadow-sm"
                      style={{ backgroundColor: hex }}
                      title={outfit.colors[i] || hex}
                    />
                  ))}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <h3 className="text-xl font-bold font-brand tracking-wide text-white">
                    {outfit.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5 text-xs text-zinc-400">
                    <span className="font-mono text-violet-400">Occasion:</span>
                    <span>{outfit.occasion}</span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6 text-left">
                
                <div className="space-y-3">
                  <p className="text-xs text-zinc-300 line-clamp-2">
                    {outfit.explanation}
                  </p>

                  <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs space-y-1 text-zinc-400">
                    <p><strong className="text-zinc-300">TOP:</strong> {outfit.items.top}</p>
                    <p><strong className="text-zinc-300">BOTTOM:</strong> {outfit.items.bottom}</p>
                    <p><strong className="text-zinc-300">SHOES:</strong> {outfit.items.shoes}</p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
                  <button
                    id={`view-saved-${outfit.id}`}
                    onClick={() => onViewOutfitDetails(outfit)}
                    className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>

                  <button
                    id={`custom-saved-${outfit.id}`}
                    onClick={() => onCustomizeOutfit(outfit)}
                    className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                    title="Customize"
                  >
                    <Sliders className="w-4 h-4" />
                  </button>

                  <button
                    id={`remove-saved-${outfit.id}`}
                    onClick={() => onRemoveSavedOutfit(outfit.id)}
                    className="p-2.5 rounded-xl bg-zinc-900 hover:bg-red-950/60 text-zinc-400 hover:text-red-400 border border-zinc-800 hover:border-red-800/40 transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
