import React, { useState } from 'react';
import { Music2, Lock, Mail, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('demo.user@gestune.ai');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 600);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-[#0B0B0B] flex items-center justify-center p-4 relative overflow-hidden select-none">
      
      {/* Animated Dark Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0B] via-[#1A080C] to-[#0D0305]" />

      {/* Center Glassmorphism Login Card */}
      <div className="w-full max-w-md relative z-10 glass-panel rounded-[20px] p-8 sm:p-10 border border-rose-800/40 transition-all">
        
        {/* Logo & Tagline */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose-700 text-white mb-3 group hover:scale-105 transition-transform shadow-[0_0_20px_rgba(225,29,72,0.4)]">
            <Music2 className="w-9 h-9 text-white fill-white/20" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
            Gestune
          </h1>
          <p className="text-xs sm:text-sm font-medium text-rose-400 mt-2">
            "Control Music with Just Your Hands."
          </p>
        </div>

        {/* Forgot Password Banner */}
        {forgotSent && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950 border border-rose-800/40 text-rose-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>Reset link sent to your email address!</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-900/80 border border-white/10 focus:border-rose-600 focus:ring-1 focus:ring-rose-600 text-white placeholder-gray-500 text-sm outline-none transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-900/80 border border-white/10 focus:border-rose-600 focus:ring-1 focus:ring-rose-600 text-white placeholder-gray-500 text-sm outline-none transition-all"
              />
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-gray-900 border-white/10 text-rose-600 focus:ring-rose-600 accent-rose-600"
              />
              <span>Remember Me</span>
            </label>

            <button
              type="button"
              onClick={() => setForgotSent(true)}
              className="text-rose-400 hover:text-rose-300 hover:underline transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          {/* Red/Rose Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-extrabold text-sm hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 mt-2 shadow-[0_0_20px_rgba(225,29,72,0.3)]"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{isSignUp ? 'Create Gestune Account' : 'Login to Gestune'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-1 border-t border-white/10" />
            <span className="px-3 text-[11px] text-gray-500 font-medium uppercase">Or</span>
            <div className="flex-1 border-t border-white/10" />
          </div>

          {/* Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-3 px-4 rounded-2xl bg-gray-900/90 border border-white/10 hover:border-rose-700/50 text-gray-200 text-xs font-semibold hover:bg-gray-800 transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z" />
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.2-.7-.4-1.5-.4-2.3z" />
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z" />
            </svg>
            <span>Continue with Google</span>
          </button>

        </form>

        {/* Signup Link */}
        <div className="mt-6 text-center text-xs text-gray-400">
          <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"} </span>
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-rose-400 font-semibold hover:underline ml-1"
          >
            {isSignUp ? 'Login here' : 'Sign up for free'}
          </button>
        </div>

      </div>

    </div>
  );
};
