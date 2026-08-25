import React from 'react';
import { Compass, Sparkles, ArrowRight, Check, Tag } from 'lucide-react';
import { STYLE_DISCOVERIES } from '../data/mockData';
import { StyleCategoryInfo, StyleArchetype } from '../types';

interface StyleDiscoveryViewProps {
  onExploreStyle: (styleName: StyleArchetype) => void;
}

export const StyleDiscoveryView: React.FC<StyleDiscoveryViewProps> = ({
  onExploreStyle
}) => {
  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
          <Compass className="w-3.5 h-3.5" />
          <span>Aesthetic Taxonomy</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
          Discover Your Style
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          From architectural minimalism to relaxed tailoring, explore timeless fashion archetypes and generate outfits styled precisely to your taste.
        </p>
      </div>

      {/* Grid of Styles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {STYLE_DISCOVERIES.map((styleInfo) => (
          <div
            key={styleInfo.id}
            id={`style-card-${styleInfo.id}`}
            className="bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col group transition-all"
          >
            {/* Visual Header */}
            <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
              <img
                src={styleInfo.imageUrl}
                alt={styleInfo.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800/40">
                  Archetype
                </span>
                <h3 className="text-2xl font-bold font-brand tracking-wide text-white mt-1">
                  {styleInfo.name}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-6 text-left">
              
              <div className="space-y-4">
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {styleInfo.description}
                </p>

                {/* Key Signature Elements */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">
                    Signature Elements
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {styleInfo.keyElements.map((el, i) => (
                      <span key={i} className="text-[11px] px-2.5 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800 flex items-center gap-1">
                        <Check className="w-3 h-3 text-violet-400" />
                        <span>{el}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Example Blueprint Box */}
                <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1 text-xs text-zinc-400">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                    Archetype Blueprint
                  </div>
                  <p className="text-zinc-200">
                    <strong className="text-zinc-400">Top:</strong> {styleInfo.exampleItems.top}
                  </p>
                  <p className="text-zinc-200">
                    <strong className="text-zinc-400">Bottom:</strong> {styleInfo.exampleItems.bottom}
                  </p>
                  <p className="text-zinc-200">
                    <strong className="text-zinc-400">Shoes:</strong> {styleInfo.exampleItems.shoes}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-zinc-800/80">
                <button
                  id={`explore-style-btn-${styleInfo.id}`}
                  onClick={() => onExploreStyle(styleInfo.name)}
                  className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 active:scale-95 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explore {styleInfo.name} Style</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
