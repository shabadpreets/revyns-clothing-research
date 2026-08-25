import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  Check, 
  RotateCcw, 
  Bookmark, 
  Eye, 
  Layers, 
  Sliders,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { OutfitRecommendation } from '../types';

interface CustomizeOutfitViewProps {
  outfit: OutfitRecommendation;
  onBack: () => void;
  onSaveOutfit: (outfit: OutfitRecommendation) => void;
  onViewOutfitDetails: (outfit: OutfitRecommendation) => void;
}

export const CustomizeOutfitView: React.FC<CustomizeOutfitViewProps> = ({
  outfit: initialOutfit,
  onBack,
  onSaveOutfit,
  onViewOutfitDetails
}) => {
  const [currentOutfit, setCurrentOutfit] = useState<OutfitRecommendation>(initialOutfit);
  const [loading, setLoading] = useState(false);
  const [activeSlot, setActiveSlot] = useState<'top' | 'bottom' | 'outerwear' | 'shoes'>('top');

  const TOP_OPTIONS = [
    'Classic Supima Cotton White T-Shirt',
    'Crisp Oxford Cotton Button-Down Shirt',
    'Merino Wool Knit Polo in Charcoal',
    'Fine Oatmeal Cashmere Crewneck Sweater',
    'Heavyweight Boxy Drop-Shoulder Hoodie',
    'Open Camp-Collar Breathable Linen Shirt',
    'Silk-Blend Draped Evening Blouse'
  ];

  const BOTTOM_OPTIONS = [
    'Tailored Pleated Straight-Leg Trousers',
    'Vintage Indigo Japanese Selvedge Jeans',
    'Relaxed Drawstring Linen-Blend Slacks',
    'Minimalist Flat-Front Navy Chinos',
    'Wide-Leg Wool Drape Trousers',
    'Tailored Pleated Midi Skirt',
    'Structured Twill Utility Cargo Pants'
  ];

  const SHOES_OPTIONS = [
    'Clean Minimalist White Leather Sneakers',
    'Burnished Dark Chocolate Suede Penny Loafers',
    'Matte Black Italian Leather Chelsea Boots',
    'Polished Black Oxford Dress Shoes',
    'Chunky Lug-Sole Commando Derby Shoes',
    'Handcrafted Leather Espadrille Mules'
  ];

  const OUTERWEAR_OPTIONS = [
    'Unstructured Wool-Linen Tailored Blazer',
    'Minimalist Cotton Twill Overshirt',
    'Structured Camel Cashmere Overcoat',
    'Cropped Matte Technical Bomber Jacket',
    'Classic Trench Coat in British Khaki',
    'Fine Knit Zip Cardigan in Muted Olive',
    'None (Warm Weather / Single Layer)'
  ];

  const handleSelectItem = async (slot: 'top' | 'bottom' | 'outerwear' | 'shoes', item: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/customize-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentOutfit,
          slotToChange: slot,
          newItem: item === 'None (Warm Weather / Single Layer)' ? undefined : item,
          occasion: currentOutfit.occasion,
          style: currentOutfit.style
        })
      });

      if (!res.ok) throw new Error('Customization API error');
      const data = await res.json();
      if (data.updatedOutfit) {
        setCurrentOutfit(data.updatedOutfit);
      }
    } catch (err) {
      console.error(err);
      // Client fallback
      setCurrentOutfit(prev => ({
        ...prev,
        isCustomized: true,
        items: {
          ...prev.items,
          [slot]: item === 'None (Warm Weather / Single Layer)' ? undefined : item
        },
        name: `${prev.name} (Customized)`
      }));
    } finally {
      setLoading(false);
    }
  };

  const getOptionsForSlot = () => {
    switch (activeSlot) {
      case 'top': return TOP_OPTIONS;
      case 'bottom': return BOTTOM_OPTIONS;
      case 'shoes': return SHOES_OPTIONS;
      case 'outerwear': return OUTERWEAR_OPTIONS;
    }
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Top Breadcrumb & Controls */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <button
          id="customize-back-btn"
          onClick={onBack}
          className="text-xs text-zinc-400 hover:text-white flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Details</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            id="customize-save-btn"
            onClick={() => onSaveOutfit(currentOutfit)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-violet-600/25 transition-all"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Save Customization</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="space-y-2">
        <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-violet-950/60 text-violet-300 border border-violet-800/40">
          Interactive Customization
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl text-white font-normal">
          Customize Your Outfit
        </h1>
        <p className="text-xs text-zinc-400 max-w-xl">
          Swap individual garments (tops, bottoms, footwear, or layers). Revyns AI will re-balance styling harmony and provide updated fashion rationale instantly.
        </p>
      </div>

      {/* Main 2-Column Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Visual Preview & Current Piece Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-zinc-700 bg-zinc-950 shadow-2xl">
            <img
              src={currentOutfit.imageUrl}
              alt={currentOutfit.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>

            {loading && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center gap-3 text-violet-300">
                <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
                <span className="text-xs font-mono">Re-evaluating styling balance...</span>
              </div>
            )}

            <div className="absolute bottom-4 left-4 right-4 text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800/50">
                {currentOutfit.style}
              </span>
              <h3 className="text-xl font-bold font-brand tracking-wider text-white mt-1.5">
                {currentOutfit.name}
              </h3>
              <p className="text-xs text-zinc-300 line-clamp-2 mt-1">
                {currentOutfit.explanation}
              </p>
            </div>
          </div>

          {/* Current Outfit Pieces Summary */}
          <div className="bg-[#0e0e12] border border-zinc-800 rounded-2xl p-5 space-y-3 text-left">
            <h4 className="text-xs uppercase font-bold tracking-wider font-mono text-zinc-400">
              Active Garments
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800">
                <span className="text-zinc-400 font-mono text-[10px]">TOP:</span>
                <span className="text-white font-medium truncate max-w-[200px]">{currentOutfit.items.top}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800">
                <span className="text-zinc-400 font-mono text-[10px]">BOTTOM:</span>
                <span className="text-white font-medium truncate max-w-[200px]">{currentOutfit.items.bottom}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800">
                <span className="text-zinc-400 font-mono text-[10px]">OUTER:</span>
                <span className="text-white font-medium truncate max-w-[200px]">{currentOutfit.items.outerwear || 'None'}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800">
                <span className="text-zinc-400 font-mono text-[10px]">SHOES:</span>
                <span className="text-white font-medium truncate max-w-[200px]">{currentOutfit.items.shoes}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Piece Replacement Controls */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
            {[
              { id: 'top', label: 'Top Piece' },
              { id: 'bottom', label: 'Bottoms' },
              { id: 'outerwear', label: 'Outerwear' },
              { id: 'shoes', label: 'Footwear' },
            ].map((tab) => (
              <button
                key={tab.id}
                id={`custom-tab-${tab.id}`}
                onClick={() => setActiveSlot(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeSlot === tab.id
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
              <span>Choose Replacement for <strong className="text-violet-400 uppercase">{activeSlot}</strong></span>
              {loading && <span className="text-violet-400 text-xs font-mono animate-pulse">Syncing...</span>}
            </h3>

            <div className="grid grid-cols-1 gap-2.5">
              {getOptionsForSlot().map((item, idx) => {
                const currentVal = activeSlot === 'top' 
                  ? currentOutfit.items.top 
                  : activeSlot === 'bottom' 
                  ? currentOutfit.items.bottom 
                  : activeSlot === 'outerwear' 
                  ? currentOutfit.items.outerwear 
                  : currentOutfit.items.shoes;
                
                const isCurrent = currentVal === item || (item.startsWith('None') && !currentVal);

                return (
                  <button
                    key={idx}
                    id={`option-${activeSlot}-${idx}`}
                    onClick={() => handleSelectItem(activeSlot, item)}
                    disabled={loading}
                    className={`p-4 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                      isCurrent
                        ? 'border-violet-500 bg-violet-950/40 text-white ring-1 ring-violet-500'
                        : 'border-zinc-800 bg-[#0e0e12] text-zinc-300 hover:border-zinc-700 hover:text-white hover:bg-zinc-900/60'
                    }`}
                  >
                    <span className="font-medium pr-4">{item}</span>
                    {isCurrent ? (
                      <span className="flex items-center gap-1 text-[11px] text-violet-400 font-mono flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono flex-shrink-0">
                        Select
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Updated Rationale Callout */}
          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <div className="flex items-center gap-2 text-violet-400">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase font-bold font-mono">Stylist Harmony Analysis</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {currentOutfit.whyItWorks}
            </p>
          </div>

          {/* Action Row */}
          <div className="pt-4 flex items-center gap-3">
            <button
              id="view-customized-details-btn"
              onClick={() => onViewOutfitDetails(currentOutfit)}
              className="flex-1 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25"
            >
              <Eye className="w-4 h-4" />
              <span>View Full Customized Look</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
