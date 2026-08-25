import React from 'react';
import { Sparkles, Shield, Compass, Heart, ArrowRight, Eye, Layers } from 'lucide-react';

interface AboutViewProps {
  onNavigateToStylist: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigateToStylist }) => {
  return (
    <div className="min-h-screen py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-16 animate-in fade-in duration-300 text-left">
      
      {/* Hero Section */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Vision</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-6xl text-white font-normal leading-tight">
          "Find Your Style. Powered by AI."
        </h1>
        <p className="text-base text-zinc-300 leading-relaxed font-light">
          Revyns (<strong>revyns.com</strong>) was founded on a simple principle: getting dressed should feel inspiring, deliberate, and effortless. We blend computer vision intelligence with real-world fashion theory to deliver personalized outfit guidance.
        </p>
      </div>

      {/* 3 Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-3xl bg-[#0e0e12] border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white font-brand">Harmonic Fashion Theory</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Our AI understands tonal values, complementary contrast, silhouette proportions, and occasion dress codes to ensure every recommendation is wearable in real life.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#0e0e12] border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white font-brand">Ethical & Unbiased AI</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Zero body-type scoring or appearance judgments. We never assume your gender from a photo. Users always choose their preferred fashion lens with total autonomy.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#0e0e12] border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white font-brand">Wardrobe Maximization</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Great styling isn't about buying endless new clothes. Revyns helps you curate versatile capsule wardrobes and breathe fresh life into items you already own.
          </p>
        </div>
      </div>

      {/* Mission statement breakdown */}
      <div className="bg-gradient-to-br from-zinc-950 via-[#0e0e14] to-violet-950/30 border border-zinc-800 rounded-3xl p-8 sm:p-12 space-y-6">
        <h2 className="font-editorial text-2xl sm:text-3xl text-white">
          The Revyns Philosophy
        </h2>
        <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <p>
            Fashion should never feel intimidating. Most people wear only 20% of their wardrobe 80% of the time, often because pairing distinct cuts, colors, and textures requires mental bandwidth during busy mornings.
          </p>
          <p>
            Revyns acts as your discreet, non-judgmental digital stylist. Whether preparing for an important presentation, a summer wedding, a relaxed weekend brunch, or building an intentional minimal capsule, Revyns gives you high-fidelity inspiration in seconds.
          </p>
        </div>

        <div className="pt-4">
          <button
            onClick={onNavigateToStylist}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-xl shadow-violet-600/30 transition-all"
          >
            <span>Try Revyns AI Stylist</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
