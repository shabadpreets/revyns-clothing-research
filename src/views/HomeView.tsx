import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  UploadCloud, 
  Sliders, 
  Zap, 
  Bookmark, 
  Layers, 
  Palette, 
  Compass, 
  ShieldCheck, 
  CheckCircle2, 
  Eye,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { FashionCategory, StyleArchetype, ColorPalette } from '../types';
import { COLOR_PALETTES, STYLE_DISCOVERIES, SAMPLE_OUTFITS } from '../data/mockData';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onExploreCategory: (category: FashionCategory) => void;
  onExploreStyle: (style: StyleArchetype) => void;
  onBuildWithPalette: (palette: ColorPalette) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onExploreCategory,
  onExploreStyle,
  onBuildWithPalette
}) => {
  return (
    <div className="space-y-24 sm:space-y-32 pb-20 animate-in fade-in duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 lg:pt-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        
        {/* Background glow mesh */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-950/80 border border-violet-800/50 text-violet-300 text-xs font-mono shadow-inner">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
              <span>Next-Gen Computer Vision Fashion AI</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl text-white font-normal leading-[1.08] tracking-tight">
                Find Your Style. <br />
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-white">
                  Powered by AI.
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-light leading-relaxed">
                Upload a photo and let Revyns create personalized clothing and outfit recommendations tailored to your style, occasion, and preferences.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-try-stylist-btn"
                onClick={() => onNavigate('ai-stylist')}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-3 shadow-2xl shadow-violet-600/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4 text-violet-200" />
                <span>Try AI Stylist</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-explore-styles-btn"
                onClick={() => onNavigate('style-discovery')}
                className="px-7 py-4 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 hover:text-white text-xs font-semibold uppercase tracking-wider border border-zinc-700 flex items-center justify-center gap-2 transition-colors"
              >
                <Compass className="w-4 h-4 text-violet-400" />
                <span>Explore Styles</span>
              </button>
            </div>

            {/* Micro proof points */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-zinc-400 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>No face required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Men's, Women's & Neutral</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero photo retention</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Cards Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-zinc-700 bg-zinc-950 shadow-2xl shadow-black/80 group">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
                alt="AI Stylist preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              {/* Scanning visual overlay */}
              <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-violet-400 to-transparent shadow-[0_0_12px_#a855f7] animate-scan"></div>

              {/* Floating interactive card 1 */}
              <div className="absolute top-6 right-6 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-zinc-700/80 shadow-xl text-left space-y-1 max-w-[170px]">
                <div className="flex items-center justify-between text-[10px] text-violet-300 font-mono">
                  <span>AI DETECTED</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <p className="text-xs font-bold text-white leading-tight">Navy Linen Blazer</p>
                <div className="flex items-center gap-1 pt-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1e293b] border border-white/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f8fafc] border border-white/40"></span>
                  <span className="text-[9px] text-zinc-400 font-mono">98% Match</span>
                </div>
              </div>

              {/* Floating interactive card 2: Bottom recommendation pill */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/85 backdrop-blur-md border border-zinc-700 text-left space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800/40">
                    Smart Casual Edit
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">Dinner / Office</span>
                </div>
                <h4 className="text-sm font-bold text-white font-brand">Monochrome Modern Drape</h4>
                <p className="text-[11px] text-zinc-300 leading-snug line-clamp-2">
                  Harmonized navy tailored overshirt paired with ecru pleated chinos and minimalist white leather court sneakers.
                </p>
              </div>

            </div>
          </div>

        </div>

      </section>


      {/* 2. HOW IT WORKS (4 STEPS) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2.5 py-0.5 rounded">
            Simple 4-Step Flow
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-white font-normal">
            How Revyns AI Works
          </h2>
          <p className="text-sm text-zinc-400">
            From photo capture to curated outfit blueprints in under 10 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Upload or Take a Photo',
              desc: 'Upload a clothing snapshot or capture directly with your camera. Face not required.',
              icon: UploadCloud
            },
            {
              step: '02',
              title: 'Select Preferences',
              desc: 'Choose fashion category, occasion, style archetype, color tones, and silhouette fit.',
              icon: Sliders
            },
            {
              step: '03',
              title: 'AI Vision Analysis',
              desc: 'Our Gemini-powered fashion engine identifies cuts, textures, and color values.',
              icon: Zap
            },
            {
              step: '04',
              title: 'Curated Outfits',
              desc: 'Receive 3 complete outfits with garment breakdowns, styling rationale, and live customization.',
              icon: Sparkles
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-4 text-left group transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-violet-950/50 border border-violet-800/40 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-zinc-700 group-hover:text-violet-500 transition-colors">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white font-brand tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* 3. CORE FEATURES SECTION (6 CARDS) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2.5 py-0.5 rounded">
            Fashion Intelligence
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-white font-normal">
            Engineered For Effortless Style
          </h2>
          <p className="text-sm text-zinc-400">
            A comprehensive suite of personal styling tools powered by deep fashion understanding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          
          {/* Card 1 */}
          <div className="p-7 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-3 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
              <UploadCloud className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-brand">Photo-Based Styling</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Upload existing clothing items to receive high-synergy recommendations for complementary tops, bottoms, outerwear, and footwear.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-7 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-3 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-brand">Occasion-Based Dressing</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Whether styling for weddings, boardroom presentations, weekend brunch, or date nights, Revyns applies precise dress codes.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-7 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-3 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-brand">Color Palette Assistant</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Discover harmonized tonal palettes—from classic navy & white to earthy olive & cream—complete with color theory breakdown.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-7 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-3 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-brand">Virtual Wardrobe Maximizer</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Catalog items you already own to generate fresh capsule formulas without constantly purchasing new fast fashion garments.
            </p>
          </div>

          {/* Card 5 */}
          <div className="p-7 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-3 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-brand">Style Discovery Taxonomy</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Explore 10 curated fashion archetypes (Minimal, Streetwear, Smart Casual, Old Money, Sporty) with signature item blueprints.
            </p>
          </div>

          {/* Card 6 */}
          <div className="p-7 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-3 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-brand">Live Piece Customization</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Swap any top, bottom, outer layer, or shoes with instant AI re-balancing of the entire look's aesthetic harmony.
            </p>
          </div>

        </div>
      </section>


      {/* 4. FASHION CATEGORY SELECTOR SHOWCASE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-6 text-left">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2.5 py-0.5 rounded">
              Tailored For Everyone
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white font-normal">
              Explore By Fashion Category
            </h2>
            <p className="text-xs text-zinc-400">
              Choose your perspective. We celebrate fluid styling across all categories.
            </p>
          </div>

          <button
            onClick={() => onNavigate('ai-stylist')}
            className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1.5"
          >
            <span>Launch Stylist Wizard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              category: "Men's Fashion" as FashionCategory,
              title: "Men's Tailoring & Street",
              img: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=700&auto=format&fit=crop",
              desc: "Structured blazers, clean denim, smart trousers, knitwear & minimalist footwear."
            },
            {
              category: "Women's Fashion" as FashionCategory,
              title: "Women's Contemporary",
              img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=700&auto=format&fit=crop",
              desc: "Fluid drapes, elevated monochrome separates, chic suiting & curated accessories."
            },
            {
              category: "Gender-Neutral" as FashionCategory,
              title: "Gender-Neutral Fluid",
              img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=700&auto=format&fit=crop",
              desc: "Boxy tees, relaxed tailoring, minimalist overshirts & universal silhouettes."
            },
            {
              category: "Explore All" as FashionCategory,
              title: "Cross-Aesthetic Archive",
              img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=700&auto=format&fit=crop",
              desc: "Boundary-pushing combinations bridging vintage, modern utility, and high minimalism."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl flex flex-col justify-end p-6 text-left transition-all"
            >
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 -z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent -z-10"></div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800/40">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold font-brand tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
                <button
                  id={`cat-card-${idx}`}
                  onClick={() => onExploreCategory(item.category)}
                  className="pt-2 text-xs font-bold text-white hover:text-violet-300 flex items-center gap-1.5 uppercase tracking-wider"
                >
                  <span>Style In This Category</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 5. COLOR HARMONY PREVIEW */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-6 text-left">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2.5 py-0.5 rounded">
              Color Assistant
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white font-normal">
              Trending Harmonized Palettes
            </h2>
            <p className="text-xs text-zinc-400">
              Curated tonal recipes designed to make any outfit look effortlessly intentional.
            </p>
          </div>

          <button
            onClick={() => onNavigate('color-assistant')}
            className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1.5"
          >
            <span>View All Palettes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {COLOR_PALETTES.slice(0, 3).map((palette) => (
            <div
              key={palette.id}
              className="p-6 rounded-3xl bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 space-y-4 flex flex-col justify-between transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white font-brand">{palette.name}</h3>
                  <span className="text-[10px] font-mono text-zinc-400">{palette.occasion}</span>
                </div>

                <div className="flex h-8 rounded-xl overflow-hidden border border-zinc-700 shadow-inner">
                  {palette.colors.map((c, i) => (
                    <div
                      key={i}
                      className="flex-1"
                      style={{ backgroundColor: c.hex }}
                      title={`${c.name} (${c.hex})`}
                    />
                  ))}
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                  {palette.description}
                </p>
              </div>

              <button
                onClick={() => onBuildWithPalette(palette)}
                className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-violet-950/60 text-zinc-200 hover:text-violet-300 border border-zinc-800 hover:border-violet-500/40 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
              >
                <span>Build Look With Palette</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>


      {/* 6. ETHICAL AI & PRIVACY PLEDGE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-zinc-950 via-[#0f0f15] to-[#141420] border border-zinc-800 text-left space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 text-xs font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ethical AI Standard</span>
          </div>

          <h2 className="font-editorial text-2xl sm:text-4xl text-white font-normal">
            Respecting Your Privacy & Individuality
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-zinc-300 leading-relaxed">
            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm">No Body Scoring or Judgments</h4>
              <p className="text-zinc-400">
                Revyns is strictly calibrated to evaluate clothing items, fabric harmony, and color contrast. We never assess body shapes, physical traits, or attractiveness scores.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm">Zero-Retention Photo Security</h4>
              <p className="text-zinc-400">
                Your uploaded images are processed transiently in server memory solely during your styling session. We do not store or sell your personal photographs.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 7. FINAL CTA BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-6">
        <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-r from-violet-900/40 via-purple-900/30 to-indigo-900/40 border border-violet-700/40 space-y-6 shadow-2xl">
          <h2 className="font-editorial text-3xl sm:text-5xl text-white font-normal">
            Ready to find your signature look?
          </h2>
          <p className="text-sm text-zinc-300 max-w-md mx-auto">
            Take a photo, pick your preferred vibe, and let Revyns formulate your complete outfit combinations in seconds.
          </p>
          <div className="pt-2">
            <button
              id="final-cta-launch-btn"
              onClick={() => onNavigate('ai-stylist')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-3 shadow-2xl shadow-violet-600/40 hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4 text-violet-200" />
              <span>Launch Revyns AI Stylist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
