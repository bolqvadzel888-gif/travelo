import { useEffect, useState } from 'react';
import { Search, MapPin, Calendar, Car as CarIcon, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/language';
import type { Car } from '@/lib/types';
import CarCard from '@/components/CarCard';
import BookingForm from '@/components/BookingForm';

const HERO_IMG =
  'https://images.pexels.com/photos/20241383/pexels-photo-20241383.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function Home() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState({ city: '', vehicle_type: '', pickup_date: '', return_date: '' });

  useEffect(() => {
    supabase
      .from('cars')
      .select('*')
      .eq('status', 'approved')
      .order('featured', { ascending: false })
      .limit(6)
      .then(({ data }) => setCars((data as Car[]) ?? []));
  }, []);

  const search = () => {
    const params = new URLSearchParams();
    if (form.city) params.set('city', form.city);
    if (form.vehicle_type) params.set('type', form.vehicle_type);
    if (form.pickup_date) params.set('from', form.pickup_date);
    if (form.return_date) params.set('to', form.return_date);
    navigate(`/cars?${params.toString()}`);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <img src={HERO_IMG} alt="Tbilisi, Georgia" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/60 to-neutral-950" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 py-24 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold-400">{t('hero_tagline')}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-neutral-50 sm:text-6xl">
            {t('hero_title_1')} <span className="text-gold-400">{t('hero_title_2')}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-300">{t('hero_subtitle')}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#search" className="btn-gold">{t('hero_cta')}</a>
            <a href="/transfers" className="btn-outline !border-neutral-500/60 bg-neutral-950/40 backdrop-blur">
              {t('hero_cta_2')}
            </a>
          </div>
        </div>
      </section>

      {/* Search */}
      <section id="search" className="mx-auto -mt-10 max-w-5xl px-4 sm:px-6">
        <div className="card-dark relative z-10 p-6 shadow-2xl shadow-black/40">
          <h2 className="font-display text-lg font-semibold text-neutral-50">{t('search_title')}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="label-dark">{t('search_city')}</label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                <input value={form.city} onChange={set('city')} className="input-dark ps-9" placeholder="Tbilisi" />
              </div>
            </div>
            <div>
              <label className="label-dark">{t('search_type')}</label>
              <div className="relative">
                <CarIcon className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                <select value={form.vehicle_type} onChange={set('vehicle_type')} className="input-dark appearance-none ps-9 pe-8">
                  <option value="">{t('type_any')}</option>
                  <option value="sedan">{t('type_sedan')}</option>
                  <option value="suv">{t('type_suv')}</option>
                  <option value="van">{t('type_van')}</option>
                  <option value="luxury">{t('type_luxury')}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              </div>
            </div>
            <div>
              <label className="label-dark">{t('search_from')}</label>
              <input type="date" value={form.pickup_date} onChange={set('pickup_date')} className="input-dark [color-scheme:dark]" />
            </div>
            <div>
              <label className="label-dark">{t('search_to')}</label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                <input type="date" value={form.return_date} onChange={set('return_date')} className="input-dark pe-9 [color-scheme:dark]" />
              </div>
            </div>
            <div className="flex items-end">
              <button onClick={search} className="btn-gold w-full">
                <Search className="h-4 w-4" /> {t('search_button')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured cars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold text-neutral-50">{t('fleet_title')}</h2>
        {cars.length === 0 ? (
          <p className="mt-6 text-sm text-neutral-400">{t('fleet_empty')}</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} onBook={() => navigate(`/cars?book=${car.id}`)} />
            ))}
          </div>
        )}
      </section>

      {/* Booking */}
      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-3xl font-bold text-neutral-50">{t('book_title')}</h2>
        <p className="mt-2 text-sm text-neutral-400">{t('contact_subtitle')}</p>
        <div className="mt-8">
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
