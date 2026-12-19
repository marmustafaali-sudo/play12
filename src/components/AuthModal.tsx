import { useState } from 'react';
import { X, Lock, Mail, User, Sparkles, AlertCircle } from 'lucide-react';
import type { Translations } from '../i18n';
import { ApiError } from '../lib/api';

interface AuthModalProps {
  t: Translations;
  initialMode?: 'login' | 'register';
  onClose: () => void;
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (name: string, email: string, password: string) => Promise<void>;
}

export function AuthModal({
  t,
  initialMode = 'register',
  onClose,
  onLogin,
  onRegister,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mapError = (code: string) => {
    switch (code) {
      case 'EMAIL_EXISTS':
        return t.auth.errors.emailExists;
      case 'INVALID_CREDENTIALS':
        return t.auth.errors.invalidCredentials;
      case 'PASSWORD_TOO_SHORT':
        return t.auth.errors.passwordShort;
      case 'INVALID_EMAIL':
        return t.auth.errors.invalidEmail;
      case 'INVALID_NAME':
        return t.auth.errors.invalidName;
      default:
        return t.auth.errors.generic;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await onLogin(email.trim(), password);
      } else {
        await onRegister(name.trim(), email.trim(), password);
      }
      onClose();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(mapError(err.code));
      } else {
        setError(t.auth.errors.generic);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.1] bg-[#151517] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="flex items-start justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {mode === 'login' ? t.auth.loginTitle : t.auth.registerTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[#a4a4ab]">
              {mode === 'login' ? t.auth.loginSubtitle : t.auth.registerSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#a4a4ab] hover:bg-white/[0.08] hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 grid grid-cols-2 rounded-xl border border-white/[0.07] bg-[#0b0b0c] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                mode === 'register'
                  ? 'bg-white/[0.12] text-white'
                  : 'text-[#a4a4ab] hover:text-white'
              }`}
            >
              {t.auth.registerTab}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-white/[0.12] text-white'
                  : 'text-[#a4a4ab] hover:text-white'
              }`}
            >
              {t.auth.loginTab}
            </button>
          </div>

          {mode === 'register' && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2.5 text-xs font-medium text-amber-200">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{t.auth.welcomeBonus}</span>
            </div>
          )}

          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  {t.auth.nameLabel}
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={48}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.auth.namePlaceholder}
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0b0b0c] py-2.5 pl-9 pr-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.auth.emailLabel}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dev@example.com"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0b0b0c] py-2.5 pl-9 pr-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.auth.passwordLabel}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0b0b0c] py-2.5 pl-9 pr-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0b0b0c] transition-all hover:bg-emerald-300 disabled:opacity-60"
            >
              {loading
                ? t.auth.submitting
                : mode === 'login'
                  ? t.auth.loginButton
                  : t.auth.registerButton}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
