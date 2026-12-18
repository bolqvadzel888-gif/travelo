import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/language';
import type { Car, ServiceType } from '@/lib/types';

interface Props {
  car?: Car | null;
  defaultService?: ServiceType;
  defaultCity?: string;
  defaultMessage?: string;
}

export default function BookingForm({ car, defaultService = 'car_rental', defaultCity, defaultMessage }: Props) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    service_type: defaultService,
    city: defaultCity ?? '',
    pickup_location: '',
    dropoff_location: '',
    pickup_date: '',
    return_date: '',
    message: defaultMessage ?? '',
  });

  useEffect(() => {
    setForm((f) => ({
      ...f,
      service_type: defaultService,
      city: defaultCity ?? f.city,
      message: defaultMessage ?? f.message,
    }));
  }, [defaultService, defaultCity, defaultMessage]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('bookings').insert({
      car_id: car?.id ?? null,
      customer_name: form.customer_name,
      customer_email: form.customer_email,
      customer_phone: form.customer_phone,
      service_type: form.service_type,
      city: form.city || null,
      pickup_location: form.pickup_location || null,
      dropoff_location: form.dropoff_location || null,
      pickup_date: form.pickup_date || null,
      return_date: form.return_date || null,
      message: form.message || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setForm((f) => ({
      ...f,
      customer_name: '',
      customer_email: '',
      customer_phone: '',
      pickup_location: '',
      dropoff_location: '',
      pickup_date: '',
      return_date: '',
      message: '',
    }));
  };

  if (status === 'sent') {
    return (
      <div className="card-dark flex flex-col items-center gap-3 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-400" />
        <p className="text-sm text-neutral-300">{t('book_success')}</p>
        <button onClick={() => setStatus('idle')} className="btn-outline mt-2">
          {t('book_title')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card-dark space-y-4 p-6 sm:p-8">
      {car && (
        <div className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-4 py-3 text-sm text-gold-300">
          {car.title} — ${car.price_per_day}{t('per_day')}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-dark">{t('book_name')} *</label>
          <input required value={form.customer_name} onChange={set('customer_name')} className="input-dark" />
        </div>
        <div>
          <label className="label-dark">{t('book_email')} *</label>
          <input required type="email" value={form.customer_email} onChange={set('customer_email')} className="input-dark" />
        </div>
        <div>
          <label className="label-dark">{t('book_phone')} *</label>
          <input required value={form.customer_phone} onChange={set('customer_phone')} className="input-dark" />
        </div>
        <div>
          <label className="label-dark">{t('book_service')}</label>
          <select value={form.service_type} onChange={set('service_type')} className="input-dark">
            <option value="car_rental">{t('service_car_rental')}</option>
            <option value="transfer">{t('service_transfer')}</option>
            <option value="experience">{t('service_experience')}</option>
          </select>
        </div>
        <div>
          <label className="label-dark">{t('book_city')}</label>
          <input value={form.city} onChange={set('city')} className="input-dark" placeholder="Tbilisi, Batumi, ..." />
        </div>
        <div>
          <label className="label-dark">{t('search_from')}</label>
          <input type="date" value={form.pickup_date} onChange={set('pickup_date')} className="input-dark [color-scheme:dark]" />
        </div>
        <div>
          <label className="label-dark">{t('search_to')}</label>
          <input type="date" value={form.return_date} onChange={set('return_date')} className="input-dark [color-scheme:dark]" />
        </div>
        <div>
          <label className="label-dark">{t('book_pickup_loc')}</label>
          <input value={form.pickup_location} onChange={set('pickup_location')} className="input-dark" />
        </div>
        <div>
          <label className="label-dark">{t('book_dropoff_loc')}</label>
          <input value={form.dropoff_location} onChange={set('dropoff_location')} className="input-dark" />
        </div>
      </div>

      <div>
        <label className="label-dark">{t('book_message')}</label>
        <textarea rows={3} value={form.message} onChange={set('message')} className="input-dark" />
      </div>

      {status === 'error' && <p className="text-sm text-red-400">{t('book_error')}</p>}

      <button type="submit" disabled={status === 'sending'} className="btn-gold w-full">
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : t('book_submit')}
      </button>
    </form>
  );
}
