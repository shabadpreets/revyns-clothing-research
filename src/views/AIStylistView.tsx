import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Layers, 
  Sliders, 
  ShieldCheck, 
  Bookmark, 
  Eye, 
  Edit3, 
  RefreshCw,
  Info,
  Palette,
  Compass,
  CheckCircle2
} from 'lucide-react';
import { 
  FashionCategory, 
  OccasionType, 
  StyleArchetype, 
  ColorName, 
  FitPreference, 
  StylingPreferences, 
  OutfitRecommendation,
  WardrobeItem
} from '../types';
import { PhotoUploader } from '../components/PhotoUploader';

interface AIStylistViewProps {
  onViewOutfitDetails: (outfit: OutfitRecommendation) => void;
  onSaveOutfit: (outfit: OutfitRecommendation) => void;
  savedOutfits: OutfitRecommendation[];
  wardrobeItems: WardrobeItem[];
  initialCategory?: FashionCategory;
  initialColors?: ColorName[];
}

export const AIStylistView: React.FC<AIStylistViewProps> = ({
  onViewOutfitDetails,
  onSaveOutfit,
  savedOutfits,
  wardrobeItems,
  initialCategory,
  initialColors
}) => {
  // Wizard steps: 'upload' | 'category' | 'occasions' | 'styles' | 'colors' | 'fit' | 'summary' | 'analyzing' | 'results'
  const [currentStep, setCurrentStep] = useState<
    'upload' | 'category' | 'occasions' | 'styles' | 'colors' | 'fit' | 'summary' | 'analyzing' | 'results'
  >('upload');

  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const [preferences, setPreferences] = useState<StylingPreferences>({
    fashionCategory: initialCategory || 'Explore All',
    occasions: ['Everyday'],
    styles: ['Modern'],
    colors: initialColors || ['Navy', 'White'],
    fit: 'Regular'
  });

  const [recommendations, setRecommendations] = useState<OutfitRecommendation[]>([]);
  const [detectedClothing, setDetectedClothing] = useState<string[]>([]);
  const [detectedColors, setDetectedColors] = useState<string[]>([]);
  const [analyzingStageIndex, setAnalyzingStageIndex] = useState(0);

  const analyzingStages = [
    "Analyzing visible clothing items and textures...",
    "Understanding dominant colors and tonal contrast...",
    "Matching selected style & occasion preferences...",
    "Building harmonized outfit combinations...",
    "Finalizing personalized Revyns recommendations..."
  ];

  // Colors dictionary with hex representations
  const COLOR_OPTIONS: { name: ColorName; hex: string; textDark?: boolean }[] = [
    { name: 'Black', hex: '#121214' },
    { name: 'White', hex: '#ffffff', textDark: true },
    { name: 'Grey', hex: '#71717a' },
    { name: 'Navy', hex: '#1e293b' },
    { name: 'Blue', hex: '#2563eb' },
    { name: 'Green', hex: '#15803d' },
    { name: 'Brown', hex: '#78350f' },
    { name: 'Beige', hex: '#d6c7b2', textDark: true },
    { name: 'Red', hex: '#dc2626' },
    { name: 'Pink', hex: '#ec4899' },
    { name: 'Purple', hex: '#9333ea' },
    { name: 'Orange', hex: '#ea580c' },
    { name: 'Yellow', hex: '#eab308', textDark: true },
    { name: 'No Preference', hex: '#3f3f46' }
  ];

  const FASHION_CATEGORIES: { id: FashionCategory; label: string; desc: string }[] = [
    { id: "Men's Fashion", label: "Men's Fashion", desc: "Tailored tailoring, structured separates, streetwear, and classic cuts" },
    { id: "Women's Fashion", label: "Women's Fashion", desc: "Contemporary silhouettes, elevated separates, fluid drapes, and chic edits" },
    { id: "Gender-Neutral", label: "Gender-Neutral", desc: "Fluid, minimalist, boxy, and universally versatile pieces" },
    { id: "Explore All", label: "Explore All", desc: "Cross-category inspiration across all aesthetics and collections" }
  ];

  const OCCASION_OPTIONS: OccasionType[] = [
    'Casual',
    'Everyday',
    'College / School',
    'Office',
    'Business',
    'Dinner',
    'Party',
    'Wedding',
    'Date',
    'Travel',
    'Festival',
    'Formal',
    'Sports / Active'
  ];

  const STYLE_OPTIONS: StyleArchetype[] = [
    'Minimal',
    'Classic',
    'Modern',
    'Streetwear',
    'Smart Casual',
    'Formal',
    'Sporty',
    'Relaxed',
    'Elegant',
    'Vintage-inspired',
    'Traditional',
    'Trendy',
    'No Preference'
  ];

  const FIT_OPTIONS: { id: FitPreference; label: string; desc: string }[] = [
    { id: 'Relaxed', label: 'Relaxed Fit', desc: 'Easy-going drape with ample room through chest, waist, and thigh' },
    { id: 'Regular', label: 'Regular Fit', desc: 'Standard classic proportions following the natural silhouette' },
    { id: 'Slim', label: 'Slim Fit', desc: 'Tailored closer to the body with clean tapering' },
    { id: 'Oversized', label: 'Oversized Fit', desc: 'Intentional dropped shoulders and exaggerated boxy street volume' },
    { id: 'No Preference', label: 'No Preference', desc: 'Let the AI recommend the most flattering silhouette for the outfit' }
  ];

  // Multi-select toggle helpers
  const toggleOccasion = (occ: OccasionType) => {
    setPreferences(prev => {
      const exists = prev.occasions.includes(occ);
      if (exists) {
        const filtered = prev.occasions.filter(o => o !== occ);
        return { ...prev, occasions: filtered.length > 0 ? filtered : ['Everyday'] };
      } else {
        return { ...prev, occasions: [...prev.occasions, occ] };
      }
    });
  };

  const toggleStyle = (style: StyleArchetype) => {
    setPreferences(prev => {
      if (style === 'No Preference') {
        return { ...prev, styles: ['No Preference'] };
      }
      const cleaned = prev.styles.filter(s => s !== 'No Preference');
      const exists = cleaned.includes(style);
      if (exists) {
        const filtered = cleaned.filter(s => s !== style);
        return { ...prev, styles: filtered.length > 0 ? filtered : ['Modern'] };
      } else {
        return { ...prev, styles: [...cleaned, style] };
      }
    });
  };

  const toggleColor = (color: ColorName) => {
    setPreferences(prev => {
      if (color === 'No Preference') {
        return { ...prev, colors: ['No Preference'] };
      }
      const cleaned = prev.colors.filter(c => c !== 'No Preference');
      const exists = cleaned.includes(color);
      if (exists) {
        const filtered = cleaned.filter(c => c !== color);
        return { ...prev, colors: filtered.length > 0 ? filtered : ['Navy'] };
      } else {
        return { ...prev, colors: [...cleaned, color] };
      }
    });
  };

  // Execution: generate recommendations
  const handleGenerateOutfits = async () => {
    setCurrentStep('analyzing');
    setAnalyzingStageIndex(0);

    // Progress timer for animated stages
    const stageInterval = setInterval(() => {
      setAnalyzingStageIndex(prev => {
        if (prev < analyzingStages.length - 1) return prev + 1;
        return prev;
      });
    }, 600);

    try {
      const res = await fetch('/api/analyze-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedPhoto,
          fashionCategory: preferences.fashionCategory,
          occasions: preferences.occasions,
          styles: preferences.styles,
          colors: preferences.colors,
          fit: preferences.fit,
          wardrobeSummary: wardrobeItems.map(w => `${w.category}: ${w.name} (${w.color})`).join(", ")
        })
      });

      if (!res.ok) throw new Error('Generation failed');
      const data = await res.json();

      setDetectedClothing(data.detectedClothing || ['Structured Top', 'Tailored Bottom']);
      setDetectedColors(data.detectedColors || ['Navy', 'White']);
      setRecommendations(data.recommendations || []);
    } catch (err) {
      console.error(err);
    } finally {
      clearInterval(stageInterval);
      setTimeout(() => {
        setCurrentStep('results');
      }, 700);
    }
  };

  const isSaved = (outfitId: string) => {
    return savedOutfits.some(s => s.id === outfitId);
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Top Breadcrumb / Step Indicator (when not in analyzing screen) */}
      {currentStep !== 'analyzing' && (
        <div className="mb-8 flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="font-brand font-bold text-white tracking-wider">AI STYLIST</span>
            <span>/</span>
            <span className="capitalize text-violet-400 font-medium">
              {currentStep === 'upload' && '1. Photo Upload'}
              {currentStep === 'category' && '2. Category'}
              {currentStep === 'occasions' && '3. Occasion'}
              {currentStep === 'styles' && '4. Style'}
              {currentStep === 'colors' && '5. Color Palette'}
              {currentStep === 'fit' && '6. Fit Preference'}
              {currentStep === 'summary' && '7. Review & Generate'}
              {currentStep === 'results' && 'Recommendations'}
            </span>
          </div>

          {currentStep !== 'upload' && currentStep !== 'results' && (
            <button
              id="wizard-back-btn"
              onClick={() => {
                if (currentStep === 'category') setCurrentStep('upload');
                else if (currentStep === 'occasions') setCurrentStep('category');
                else if (currentStep === 'styles') setCurrentStep('occasions');
                else if (currentStep === 'colors') setCurrentStep('styles');
                else if (currentStep === 'fit') setCurrentStep('colors');
                else if (currentStep === 'summary') setCurrentStep('fit');
              }}
              className="text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          )}

          {currentStep === 'results' && (
            <button
              id="stylist-restart-btn"
              onClick={() => setCurrentStep('upload')}
              className="text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>New Analysis</span>
            </button>
          )}
        </div>
      )}

      {/* STEP 1: PHOTO UPLOAD */}
      {currentStep === 'upload' && (
        <PhotoUploader
          selectedPhoto={selectedPhoto}
          onPhotoSelected={(photo) => setSelectedPhoto(photo)}
          onContinue={() => setCurrentStep('category')}
        />
      )}

      {/* STEP 2: FASHION CATEGORY */}
      {currentStep === 'category' && (
        <div className="max-w-3xl mx-auto space-y-8 text-center animate-in fade-in duration-300">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
              Step 2 of 6
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              What kind of fashion are you looking for?
            </h2>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Select your preferred fashion perspective. We never automatically assume your preferences based on appearance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {FASHION_CATEGORIES.map((cat) => {
              const isSelected = preferences.fashionCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id.replace(/[^a-zA-Z]/g, '')}`}
                  onClick={() => setPreferences({ ...preferences, fashionCategory: cat.id })}
                  className={`p-6 rounded-2xl border transition-all text-left relative overflow-hidden group ${
                    isSelected
                      ? 'border-violet-500 bg-violet-950/30 ring-2 ring-violet-500/40 shadow-xl'
                      : 'border-zinc-800 bg-[#0e0e12] hover:border-zinc-700 hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-white tracking-wide">{cat.label}</h3>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                      isSelected ? 'bg-violet-600 border-violet-500 text-white' : 'border-zinc-700 text-transparent'
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{cat.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              id="category-continue-btn"
              onClick={() => setCurrentStep('occasions')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/30"
            >
              <span>Next: Select Occasion</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: OCCASIONS SELECTION */}
      {currentStep === 'occasions' && (
        <div className="max-w-3xl mx-auto space-y-8 text-center animate-in fade-in duration-300">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
              Step 3 of 6
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              Where are you going?
            </h2>
            <p className="text-xs text-zinc-400">
              Select one or multiple occasions you want outfits tailored for.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-left">
            {OCCASION_OPTIONS.map((occ) => {
              const isSelected = preferences.occasions.includes(occ);
              return (
                <button
                  key={occ}
                  id={`occ-btn-${occ.replace(/[^a-zA-Z]/g, '')}`}
                  onClick={() => toggleOccasion(occ)}
                  className={`p-3.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-violet-500 bg-violet-950/40 text-violet-200 shadow-md'
                      : 'border-zinc-800 bg-[#0e0e12] text-zinc-300 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  <span className="truncate">{occ}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-violet-400 flex-shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              id="occasions-continue-btn"
              onClick={() => setCurrentStep('styles')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/30"
            >
              <span>Next: Select Style</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: STYLE SELECTION */}
      {currentStep === 'styles' && (
        <div className="max-w-3xl mx-auto space-y-8 text-center animate-in fade-in duration-300">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
              Step 4 of 6
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              What's your style?
            </h2>
            <p className="text-xs text-zinc-400">
              Choose the aesthetic directions you gravitate toward (multiple allowed).
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-left">
            {STYLE_OPTIONS.map((sty) => {
              const isSelected = preferences.styles.includes(sty);
              return (
                <button
                  key={sty}
                  id={`style-btn-${sty.replace(/[^a-zA-Z]/g, '')}`}
                  onClick={() => toggleStyle(sty)}
                  className={`p-3.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-violet-500 bg-violet-950/40 text-violet-200 shadow-md'
                      : 'border-zinc-800 bg-[#0e0e12] text-zinc-300 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  <span className="truncate">{sty}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-violet-400 flex-shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              id="style-continue-btn"
              onClick={() => setCurrentStep('colors')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/30"
            >
              <span>Next: Color Preferences</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: COLOR PREFERENCES */}
      {currentStep === 'colors' && (
        <div className="max-w-3xl mx-auto space-y-8 text-center animate-in fade-in duration-300">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
              Step 5 of 6
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              Which colors do you like?
            </h2>
            <p className="text-xs text-zinc-400">
              Select one or multiple tones you'd love featured in your recommendations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {COLOR_OPTIONS.map((col) => {
              const isSelected = preferences.colors.includes(col.name);
              return (
                <button
                  key={col.name}
                  id={`color-btn-${col.name.replace(/[^a-zA-Z]/g, '')}`}
                  onClick={() => toggleColor(col.name)}
                  className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-2 text-left relative ${
                    isSelected
                      ? 'border-violet-500 bg-violet-950/40 ring-1 ring-violet-500'
                      : 'border-zinc-800 bg-[#0e0e12] hover:border-zinc-700'
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-full border border-zinc-700 shadow-inner flex items-center justify-center"
                    style={{ backgroundColor: col.hex }}
                  >
                    {isSelected && (
                      <Check className={`w-4 h-4 ${col.textDark ? 'text-black' : 'text-white'}`} />
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-zinc-300 truncate w-full text-center">
                    {col.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              id="color-continue-btn"
              onClick={() => setCurrentStep('fit')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/30"
            >
              <span>Next: Fit Preferences</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: FIT PREFERENCE */}
      {currentStep === 'fit' && (
        <div className="max-w-3xl mx-auto space-y-8 text-center animate-in fade-in duration-300">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
              Step 6 of 6
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              What fit do you prefer?
            </h2>
            <p className="text-xs text-zinc-400">
              Choose your garment tailoring preference for silhouette recommendations.
            </p>
          </div>

          {/* Ethics callout */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-3.5 text-xs text-zinc-400 flex items-center justify-center gap-2 max-w-lg mx-auto">
            <ShieldCheck className="w-4 h-4 text-violet-400 flex-shrink-0" />
            <span>These preferences help us personalize clothing silhouettes. They are not judgments about your body or appearance.</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
            {FIT_OPTIONS.map((f) => {
              const isSelected = preferences.fit === f.id;
              return (
                <button
                  key={f.id}
                  id={`fit-btn-${f.id.replace(/[^a-zA-Z]/g, '')}`}
                  onClick={() => setPreferences({ ...preferences, fit: f.id })}
                  className={`p-4 rounded-xl border transition-all ${
                    isSelected
                      ? 'border-violet-500 bg-violet-950/30 ring-2 ring-violet-500/40'
                      : 'border-zinc-800 bg-[#0e0e12] hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white">{f.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-violet-400" />}
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{f.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              id="fit-continue-btn"
              onClick={() => setCurrentStep('summary')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/30"
            >
              <span>Review Styling Summary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: SUMMARY REVIEW */}
      {currentStep === 'summary' && (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-300">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
              Ready For Generation
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              Your Styling Blueprint
            </h2>
            <p className="text-xs text-zinc-400">
              Revyns AI is prepared to synthesize your photo data and preferences into 3 wearable looks.
            </p>
          </div>

          <div className="bg-[#0e0e12] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            {/* Top Photo Mini Preview if uploaded */}
            {selectedPhoto && (
              <div className="flex items-center gap-4 pb-6 border-b border-zinc-800">
                <div className="w-16 h-20 rounded-lg overflow-hidden border border-zinc-700 bg-black flex-shrink-0">
                  <img src={selectedPhoto} alt="Uploaded outfit" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Source Photo Attached</h4>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Vision model will extract visible garment shapes and color tones.</p>
                  <button
                    id="summary-change-photo-btn"
                    onClick={() => setCurrentStep('upload')}
                    className="text-[11px] text-violet-400 hover:underline mt-1 inline-block"
                  >
                    Change photo
                  </button>
                </div>
              </div>
            )}

            {/* Grid of Choices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Fashion Category</span>
                <p className="font-semibold text-white">{preferences.fashionCategory}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Fit Preference</span>
                <p className="font-semibold text-white">{preferences.fit}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Occasions</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {preferences.occasions.map((o) => (
                    <span key={o} className="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                      {o}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Style Aesthetic</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {preferences.styles.map((s) => (
                    <span key={s} className="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Preferred Colors</span>
                <div className="flex flex-wrap gap-2 mt-1.5">
                  {preferences.colors.map((c) => (
                    <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-200 border border-zinc-700 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-400"></span>
                      <span>{c}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                id="summary-edit-btn"
                onClick={() => setCurrentStep('category')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-800 flex items-center justify-center gap-2"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Preferences</span>
              </button>

              <button
                id="generate-my-outfits-btn"
                onClick={handleGenerateOutfits}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-violet-600/30 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4 text-violet-200 animate-spin" style={{ animationDuration: '3s' }} />
                <span>Generate My Outfits</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* STEP 8: FULL-SCREEN AI SCANNING & PROCESSING ANIMATION */}
      {currentStep === 'analyzing' && (
        <div className="max-w-2xl mx-auto py-16 text-center space-y-8 animate-in fade-in duration-300">
          
          {/* Visual AI Scan Box */}
          <div className="relative w-48 h-64 sm:w-56 sm:h-72 mx-auto rounded-2xl overflow-hidden border-2 border-violet-500/80 bg-zinc-950 shadow-2xl shadow-violet-900/40">
            {selectedPhoto ? (
              <img src={selectedPhoto} alt="Scanning outfit" className="w-full h-full object-cover filter brightness-75 contrast-110" />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-zinc-900 to-zinc-950 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-violet-400/50" />
              </div>
            )}

            {/* Glowing Laser Scan Line */}
            <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-violet-400 to-transparent shadow-[0_0_15px_#a855f7] animate-scan"></div>
            
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px]"></div>

            <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] text-violet-300 font-mono flex items-center justify-between border border-violet-900/50">
              <span>REVYNS VISION</span>
              <span className="animate-pulse">ACTIVE</span>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl text-white">
              Revyns AI is creating your style recommendations...
            </h2>
            <p className="text-xs text-violet-300 font-mono h-6 transition-all">
              {analyzingStages[analyzingStageIndex]}
            </p>
          </div>

          {/* Step Progress Dots */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {analyzingStages.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i <= analyzingStageIndex ? 'w-8 bg-violet-500' : 'w-2 bg-zinc-800'
                }`}
              />
            ))}
          </div>

        </div>
      )}

      {/* STEP 9: RESULTS PAGE (3+ OUTFIT RECOMMENDATIONS) */}
      {currentStep === 'results' && (
        <div className="space-y-10 animate-in fade-in duration-300">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
                Personalized Recommendations
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl text-white mt-2">
                Your Style Recommendations
              </h2>
              <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                Here are your outfit combinations based on your photo analysis, color palette, and preferred styling context.
              </p>
            </div>

            {/* Detected attributes pill */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-zinc-500 font-mono">Detected context:</span>
              {detectedClothing.map((item, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800 text-[11px]">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 3 Outfit Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {recommendations.map((outfit, index) => {
              const saved = isSaved(outfit.id);
              return (
                <div
                  key={outfit.id}
                  id={`outfit-card-${outfit.id}`}
                  className="bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 rounded-2xl overflow-hidden shadow-2xl flex flex-col group transition-all"
                >
                  
                  {/* Outfit Visual Showcase */}
                  <div className="relative aspect-[4/5] bg-zinc-950 overflow-hidden">
                    <img
                      src={outfit.imageUrl}
                      alt={outfit.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent opacity-90"></div>
                    
                    {/* Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-zinc-700/60 text-[10px] uppercase tracking-wider font-mono text-zinc-300">
                      <span>Look #{index + 1}</span>
                      <span>•</span>
                      <span className="text-violet-400 font-bold">{outfit.style}</span>
                    </div>

                    {/* Color Swatch Dots */}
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

                    {/* Title overlay on bottom of image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold font-brand tracking-wider text-white">
                        {outfit.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-zinc-400 font-medium">
                        <span>Occasion: <strong className="text-zinc-200">{outfit.occasion}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    
                    <div className="space-y-4">
                      {/* Pieces List */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                          Clothing Composition
                        </span>
                        <ul className="space-y-1.5 text-xs text-zinc-300">
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-zinc-400 w-16 flex-shrink-0">TOP:</span>
                            <span className="truncate">{outfit.items.top}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-zinc-400 w-16 flex-shrink-0">BOTTOM:</span>
                            <span className="truncate">{outfit.items.bottom}</span>
                          </li>
                          {outfit.items.outerwear && (
                            <li className="flex items-start gap-2">
                              <span className="font-semibold text-zinc-400 w-16 flex-shrink-0">OUTER:</span>
                              <span className="truncate">{outfit.items.outerwear}</span>
                            </li>
                          )}
                          <li className="flex items-start gap-2">
                            <span className="font-semibold text-zinc-400 w-16 flex-shrink-0">SHOES:</span>
                            <span className="truncate">{outfit.items.shoes}</span>
                          </li>
                        </ul>
                      </div>

                      {/* Explanation Snippet */}
                      <p className="text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/80 pt-3">
                        {outfit.explanation}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-zinc-800 flex items-center gap-2">
                      <button
                        id={`view-outfit-${outfit.id}`}
                        onClick={() => onViewOutfitDetails(outfit)}
                        className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-violet-600/20"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Outfit</span>
                      </button>

                      <button
                        id={`save-outfit-btn-${outfit.id}`}
                        onClick={() => onSaveOutfit(outfit)}
                        className={`p-2.5 rounded-xl border transition-all ${
                          saved
                            ? 'bg-violet-950/60 border-violet-500 text-violet-300'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500'
                        }`}
                        title={saved ? "Saved in collection" : "Save outfit"}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-violet-400 text-violet-400' : ''}`} />
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

          {/* Bottom styling actions */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400 flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Want to explore variations?</h4>
                <p className="text-xs text-zinc-400">Click into any outfit to customize individual pieces (tops, bottoms, footwear) with live AI regeneration.</p>
              </div>
            </div>

            <button
              id="try-different-photo-btn"
              onClick={() => setCurrentStep('upload')}
              className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium border border-zinc-700 transition-colors whitespace-nowrap"
            >
              Analyze Another Photo
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
