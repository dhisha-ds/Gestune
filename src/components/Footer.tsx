import React, { useState } from 'react';
import { Music2, Github, Linkedin, Mail, ShieldCheck, Info, X, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'about' | 'privacy' | null>(null);

  return (
    <footer className="mt-20 border-t border-rose-500/15 bg-[#0B0B0B]/90 backdrop-blur-xl relative overflow-hidden">
      {/* Background glow ambient element */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-600 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(225,29,72,0.5)]">
                <Music2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Gestune</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Control your music seamlessly using computer vision hand gestures. Designed for futuristic hands-free listening.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button 
                  onClick={() => setActiveModal('about')}
                  className="hover:text-rose-400 flex items-center gap-1.5 transition-colors"
                >
                  <Info className="w-3.5 h-3.5 text-rose-500" />
                  About Gestune
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveModal('privacy')}
                  className="hover:text-rose-400 flex items-center gap-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />
                  Privacy & Camera Security
                </button>
              </li>
            </ul>
          </div>

          {/* Community & Social */}
          <div>
            <h4 className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-gray-900 border border-white/10 hover:border-rose-500/50 flex items-center justify-center text-gray-300 hover:text-rose-400 hover:scale-110 transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-gray-900 border border-white/10 hover:border-rose-500/50 flex items-center justify-center text-gray-300 hover:text-rose-400 hover:scale-110 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="mailto:contact@gestune.ai" 
                className="w-9 h-9 rounded-xl bg-gray-900 border border-white/10 hover:border-rose-500/50 flex items-center justify-center text-gray-300 hover:text-rose-400 hover:scale-110 transition-all"
                title="Contact Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Tech Badge */}
          <div className="bg-gray-900/60 p-4 rounded-2xl border border-rose-500/20 text-xs text-gray-300 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Next-Gen Vision Engine</span>
            </div>
            <p className="text-[11px] text-gray-400">
              Powered by real-time spatial neural hand tracking & Apple Vision Pro inspired aesthetic.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 Gestune AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveModal('about')} className="hover:text-gray-300">About</button>
            <button onClick={() => setActiveModal('privacy')} className="hover:text-gray-300">Privacy Policy</button>
            <a href="mailto:support@gestune.ai" className="hover:text-gray-300">Contact</a>
          </div>
        </div>
      </div>

      {/* About Modal */}
      {activeModal === 'about' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-rose-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-rose-500/20 rounded-2xl text-rose-400 border border-rose-500/40">
                <Music2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">About Gestune AI</h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              Gestune is an artificial intelligence-powered hands-free music player designed to eliminate traditional touch controllers while cooking, studying, driving, or exercising.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              Using computer vision neural models, Gestune recognizes subtle hand movements like Thumb Up (Play), Fist (Pause), Pointing Left/Right (Track Skip), and Peace Sign (Volume Control).
            </p>
            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-2xl shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {activeModal === 'privacy' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-rose-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-rose-500/20 rounded-2xl text-rose-400 border border-rose-500/40">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Privacy & Camera Security</h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              Your camera privacy is 100% guaranteed. All computer vision hand gesture computations run strictly inside your browser environment.
            </p>
            <ul className="list-disc list-inside text-xs text-gray-400 space-y-2 mb-6">
              <li>No video or webcam frames are recorded or saved.</li>
              <li>No camera feeds leave your personal device.</li>
              <li>Camera access can be revoked at any time from your browser settings.</li>
            </ul>
            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-2xl shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
