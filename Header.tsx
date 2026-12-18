import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { useLanguage } from '@/lib/language';
import { LANGUAGES } from '@/lib/i18n';

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const { session } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: t('nav_home') },
    { to: '/cars', label: t('nav_fleet') },
    { to: '/transfers', label: t('nav_transfers') },
    { to: '/experiences', label: t('nav_experiences') },
    { to: '/contact', label: t('nav_contact') },
  ];

  const isActive = (to: string) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="font-display text-2xl font-bold tracking-wide text-neutral-50">
            TRAVE<span className="text-gold-400">LO</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                isActive(l.to) ? 'text-gold-400' : 'text-neutral-300 hover:text-neutral-50'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-neutral-300 transition hover:text-gold-400"
              aria-label="Language"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline uppercase">{lang}</span>
            </button>
            {langOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                <div className="absolute end-0 z-50 mt-1 w-40 rounded-xl border border-neutral-800 bg-neutral-900 py-1.5 shadow-xl">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-start text-sm transition hover:bg-neutral-800 ${
                        l.code === lang ? 'text-gold-400' : 'text-neutral-300'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {session ? (
            <Link to="/dashboard" className="btn-outline hidden !py-2 md:inline-flex">
              {t('nav_dashboard')}
            </Link>
          ) : (
            <Link to="/signin" className="btn-outline hidden !py-2 md:inline-flex">
              {t('nav_signin')}
            </Link>
          )}

          <button
            className="rounded-lg p-2 text-neutral-300 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-neutral-800 bg-neutral-950 px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive(l.to) ? 'text-gold-400' : 'text-neutral-300'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to={session ? '/dashboard' : '/signin'}
            onClick={() => setMenuOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-300"
          >
            {session ? t('nav_dashboard') : t('nav_signin')}
          </Link>
        </nav>
      )}
    </header>
  );
}
