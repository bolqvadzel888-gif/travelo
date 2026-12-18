import { useState, type FormEvent } from 'react';
import { Loader2, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/language';

export default function SignIn() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    if (mode === 'register') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      setBusy(false);
      if (error) {
        setError(error.message);
        return;
      }
      setNotice('Account created. You can sign in now.');
      setMode('signin');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    // Profiles are created by a database trigger; give it a beat, then route by role.
    await new Promise((r) => setTimeout(r, 500));
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .maybeSingle();
    navigate(profile?.role === 'customer' ? '/account' : '/dashboard');
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16">
      <div className="card-dark p-8">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-gold-400" />
          <h1 className="font-display text-2xl font-bold text-neutral-50">
            {mode === 'signin' ? t('nav_signin') : 'Create Customer Account'}
          </h1>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-1 rounded-lg bg-neutral-800/60 p-1">
          <button
            type="button"
            onClick={() => { setMode('signin'); setError(null); setNotice(null); }}
            className={`rounded-md py-2 text-sm font-medium transition ${mode === 'signin' ? 'bg-gold-500 text-neutral-950' : 'text-neutral-300'}`}
          >
            {t('nav_signin')}
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(null); setNotice(null); }}
            className={`rounded-md py-2 text-sm font-medium transition ${mode === 'register' ? 'bg-gold-500 text-neutral-950' : 'text-neutral-300'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <div>
              <label className="label-dark">{t('book_name')}</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="input-dark" />
            </div>
          )}
          <div>
            <label className="label-dark">{t('book_email')}</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-dark" />
          </div>
          <div>
            <label className="label-dark">Password</label>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="input-dark" />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          {notice && <p className="text-sm text-emerald-400">{notice}</p>}
          <button type="submit" disabled={busy} className="btn-gold w-full">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === 'signin' ? t('nav_signin') : 'Create Account'}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-neutral-500">
          Owner accounts are created by the TRAVELO administrator only.
        </p>
      </div>
    </div>
  );
}
