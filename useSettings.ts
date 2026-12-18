import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { SiteSettings } from './types';

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    supabase
      .from('settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data }) => setSettings((data as SiteSettings) ?? null));
  }, []);

  return settings;
}

export function whatsappLink(whatsapp: string | null, text: string) {
  if (!whatsapp) return null;
  const digits = whatsapp.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
