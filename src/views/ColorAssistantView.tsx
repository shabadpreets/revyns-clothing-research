import React from 'react';
import { Palette, Sparkles, ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { COLOR_PALETTES } from '../data/mockData';
import { ColorPalette, ColorName } from '../types';

interface ColorAssistantViewProps {
  onBuildOutfitWithPalette: (palette: ColorPalette) => void;
}

export const ColorAssistantView: React.FC<ColorAssistantViewProps> = ({
  onBuildOutfitWithPalette
}) => {
  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
          <Palette className="w-3.5 h-3.5" />
          <span>Color Theory & Harmony</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
          Revyns Color Assistant
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Explore intentional color combinations for your next outfit. Discover how contrasting values and cohesive undertones create effortless elegance.
        </p>
      </div>

      {/* Palette Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COLOR_PALETTES.map((palette) => (
          <div
            key={palette.id}
            id={`palette-card-${palette.id}`}
            className="bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col group transition-all"
          >
            
            {/* Visual Cover */}
            <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
              <img
                src={palette.previewImage}
                alt={palette.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent"></div>
              
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-zinc-700/60 text-[10px] uppercase tracking-wider font-mono text-violet-300">
                {palette.style}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-6 text-left">
              
              <div className="space-y-4">
                
                {/* Palette Title */}
                <div>
                  <h3 className="text-xl font-bold font-brand tracking-wide text-white">
                    {palette.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-zinc-400">
                    <span className="font-mono text-[11px] text-violet-400">Occasion:</span>
                    <span>{palette.occasion}</span>
                  </div>
                </div>

                {/* Color Swatch Bars */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">
                    Harmonic Swatches
                  </span>
                  <div className="flex h-9 rounded-xl overflow-hidden border border-zinc-700 shadow-inner">
                    {palette.colors.map((c, i) => (
                      <div
                        key={i}
                        className="flex-1 relative group/swatch transition-transform hover:scale-105 hover:z-10"
                        style={{ backgroundColor: c.hex }}
                        title={`${c.name} (${c.hex})`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono px-0.5">
                    {palette.colors.map((c, i) => (
                      <span key={i} className="truncate max-w-[70px]">{c.name}</span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {palette.description}
                </p>

                {/* Example Blueprint */}
                <div className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">
                    Example Outfit Pairing
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {palette.exampleOutfit}
                  </p>
                </div>

              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-zinc-800/80">
                <button
                  id={`build-with-palette-${palette.id}`}
                  onClick={() => onBuildOutfitWithPalette(palette)}
                  className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 active:scale-95 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Build Outfit With This Palette</span>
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
