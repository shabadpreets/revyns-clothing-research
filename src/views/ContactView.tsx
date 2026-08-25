import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Styling Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-300 text-left">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
          <Mail className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
          Contact Revyns
        </h1>
        <p className="text-sm text-zinc-400">
          Have feedback on an AI styling recommendation, partnership inquiry, or technical question? We would love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Info Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-[#0e0e12] border border-zinc-800 space-y-4">
            <h3 className="text-base font-bold text-white font-brand">Direct Contact</h3>
            
            <div className="space-y-3 text-xs text-zinc-300">
              <div>
                <span className="text-[10px] uppercase font-mono text-zinc-500 block">General Inquiries</span>
                <p className="font-medium text-white">hello@revyns.com</p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-zinc-500 block">Stylist Support</span>
                <p className="font-medium text-white">support@revyns.com</p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-zinc-500 block">Domain</span>
                <p className="font-medium text-violet-400">revyns.com</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider text-violet-400">
              Instant AI Assistant
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              If you have urgent fashion or styling questions, our 24/7 Revyns AI Stylist is available via the floating chat widget on the bottom right.
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="md:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e0e12] border border-zinc-800 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-950/60 border border-emerald-800 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-brand">Message Received</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Thank you for reaching out, {name}. A member of the Revyns team will review your note and respond to {email} shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-white"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  >
                    <option value="Styling Feedback">Styling Feedback</option>
                    <option value="AI Recommendation Inquiry">AI Recommendation Inquiry</option>
                    <option value="Bug Report">Bug Report</option>
                    <option value="Brand Partnership">Brand Partnership</option>
                    <option value="Press & Media">Press & Media</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you're thinking..."
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
