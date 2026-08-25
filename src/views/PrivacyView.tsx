import React from 'react';
import { ShieldCheck, Lock, EyeOff, FileText, CheckCircle2, UserCheck } from 'lucide-react';

export const PrivacyView: React.FC = () => {
  return (
    <div className="min-h-screen py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-300 text-left">
      
      {/* Header */}
      <div className="space-y-3 border-b border-zinc-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Zero-Retention Privacy Architecture</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
          Privacy Policy & Ethical AI Pledge
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400">
          Last updated: January 2026 • revyns.com
        </p>
      </div>

      {/* Summary Highlight Box */}
      <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider text-violet-400">
          Our 4 Fundamental Privacy Commitments
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-300">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span><strong>Zero-Storage Photos:</strong> Uploaded photos are processed in transient memory and never saved to permanent public databases.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span><strong>No Body or Facial Tracking:</strong> Faces are completely optional. We analyze clothing cuts, patterns, and color values only.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span><strong>Gender Autonomy:</strong> We never attempt to predict gender. You decide whether to explore Men's, Women's, or Gender-Neutral fashion.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span><strong>No Ad Data Selling:</strong> We never sell your wardrobe choices or photos to third-party ad networks or brokers.</span>
          </div>
        </div>
      </div>

      {/* Policy Sections */}
      <div className="space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white font-brand">
            1. Photo & Image Processing
          </h2>
          <p>
            When you upload or take a photo through Revyns AI Stylist, the image data is encrypted in transit and passed to our secure server-side AI vision engine exclusively to extract visible garment pieces (e.g. "navy chore jacket, white crewneck") and color hex codes.
          </p>
          <p>
            Once the recommendation blueprint is synthesized, the image buffer is purged. We do not maintain a permanent gallery of your uploaded personal photos.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white font-brand">
            2. Responsible AI Guidelines
          </h2>
          <p>
            Revyns is engineered around positive, inclusive styling principles. Our models are strictly prompted and constrained against:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
            <li>Evaluating personal physical attractiveness or body scores.</li>
            <li>Making unsolicited assumptions about gender identity.</li>
            <li>Enforcing restrictive stereotypes around color, fit, or occasion dress.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white font-brand">
            3. Local Storage of Saved Outfits & Wardrobe
          </h2>
          <p>
            Your saved outfits and virtual wardrobe items are saved securely to your browser's persistent state. You maintain complete control to remove, edit, or clear any items whenever you wish.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white font-brand">
            4. Contact Our Privacy Officer
          </h2>
          <p>
            If you have any questions regarding your data or our AI safety guardrails, please reach out to <span className="text-violet-400 font-mono">privacy@revyns.com</span>.
          </p>
        </section>

      </div>

    </div>
  );
};
