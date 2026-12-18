import { Mail, MessageCircle, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/language';
import { useSettings, whatsappLink } from '@/lib/useSettings';

export default function Footer() {
  const { t } = useLanguage();
  const settings = useSettings();
  const wa = whatsappLink(settings?.whatsapp ?? null, 'Hello TRAVELO');

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-display text-2xl font-bold tracking-wide text-neutral-50">
              TRAVE<span className="text-gold-400">LO</span>
            </span>
            <p className="mt-3 text-sm text-neutral-400">{t('hero_tagline')}</p>
            <p className="mt-1 text-xs text-neutral-500">Cars • Transfers • Experiences</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-300">
              {t('nav_contact')}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              {settings?.contact_phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                  <a href={`tel:${settings.contact_phone.replace(/\s/g, '')}`} className="hover:text-gold-400" dir="ltr">
                    {settings.contact_phone}
                  </a>
                </li>
              )}
              {settings?.contact_email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                  <a href={`mailto:${settings.contact_email}`} className="hover:text-gold-400">
                    {settings.contact_email}
                  </a>
                </li>
              )}
              {settings?.address && (
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-gold-500" />
                  {settings.address}
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-300">
              {t('nav_home')}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li>
                <Link to="/cars" className="hover:text-gold-400">{t('nav_fleet')}</Link>
              </li>
              <li>
                <Link to="/transfers" className="hover:text-gold-400">{t('nav_transfers')}</Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-gold-400">{t('nav_experiences')}</Link>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-gold-400">
                    <MessageCircle className="h-4 w-4 text-gold-500" /> WhatsApp
                  </a>
                </li>
              )}
              <li>
                <Link to="/signin" className="text-xs text-neutral-600 hover:text-gold-400">
                  {t('footer_admin')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-800/60 pt-6 text-center text-xs text-neutral-600">
          © {new Date().getFullYear()} TRAVELO. {t('footer_rights')}
        </div>
      </div>
    </footer>
  );
}
