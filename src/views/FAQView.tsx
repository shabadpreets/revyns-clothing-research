import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, ArrowRight } from 'lucide-react';

interface FAQViewProps {
  onNavigateToStylist: () => void;
}

export const FAQView: React.FC<FAQViewProps> = ({ onNavigateToStylist }) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  const toggleIndex = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter(i => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  const FAQS = [
    {
      q: "Do I need to show my face in the uploaded photo?",
      a: "No! Your face is completely optional. Revyns focuses exclusively on your clothing items, silhouettes, fabrics, and color harmony. You can crop your face out or wear sunglasses—our AI vision engine only cares about what you are wearing."
    },
    {
      q: "What image formats and file sizes are supported?",
      a: "We support JPG, JPEG, PNG, and WEBP image formats up to 20MB. You can also take a live photo directly through your smartphone or laptop camera."
    },
    {
      q: "Does Revyns make assumptions about my gender?",
      a: "Never. We believe you should always have complete control over your styling perspective. During the styling wizard, you explicitly choose between Men's Fashion, Women's Fashion, Gender-Neutral, or Explore All."
    },
    {
      q: "Can I swap or customize specific items in a generated outfit?",
      a: "Yes! Every recommended outfit includes an interactive 'Customize Pieces' feature. You can swap the top, bottom, outerwear, or footwear, and Revyns AI will immediately re-analyze the styling harmony and update the explanation."
    },
    {
      q: "How does the 'My Wardrobe' feature work?",
      a: "You can catalog pieces from your physical closet (tops, pants, jackets, shoes). When you click 'Create Outfit From My Wardrobe', Revyns synthesizes new outfit formulas that prioritize the clothes you already own, suggesting intelligent capsule pairings."
    },
    {
      q: "Are my photos saved or shared publicly?",
      a: "No. Uploaded photos are processed transiently in server memory solely to identify clothing garments and colors for your current session. We do not store or sell your photos."
    },
    {
      q: "How does the AI choose color palettes and footwear?",
      a: "Revyns uses color theory (monochromatic, analogous, complementary, and neutral-anchor frameworks) coupled with dress code norms (e.g. smart-casual dress sneaker pairing vs. formal oxfords vs. relaxed loafers) to recommend balanced outfits."
    }
  ];

  return (
    <div className="min-h-screen py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-300 text-left">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
          Help & FAQs
        </h1>
        <p className="text-sm text-zinc-400">
          Everything you need to know about Revyns AI styling, privacy, and wardrobe customization.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {FAQS.map((faq, index) => {
          const isOpen = openIndices.includes(index);
          return (
            <div
              key={index}
              className="bg-[#0e0e12] border border-zinc-800 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                id={`faq-toggle-${index}`}
                onClick={() => toggleIndex(index)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-zinc-900/50 transition-colors"
              >
                <span className="font-semibold text-sm sm:text-base text-white">
                  {faq.q}
                </span>
                <span className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 flex-shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4 text-violet-400" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/60 pt-4 animate-in fade-in duration-200">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 text-center space-y-4">
        <h3 className="text-lg font-bold text-white font-brand">Still have styling questions?</h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto">
          You can also talk in real-time with your AI Stylist using the floating chat button on the bottom right.
        </p>
        <button
          onClick={onNavigateToStylist}
          className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
        >
          <span>Launch AI Stylist</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
