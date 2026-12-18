import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/language';
import type { Car } from '@/lib/types';
import CarCard from '@/components/CarCard';
import BookingForm from '@/components/BookingForm';

export default function Cars() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  const city = params.get('city') ?? '';
  const type = params.get('type') ?? '';
  const bookId = params.get('book');

  useEffect(() => {
    setLoading(true);
    let query = supabase.from('cars').select('*').eq('status', 'approved').order('created_at', { ascending: false });
    if (city) query = query.ilike('city', `%${city}%`);
    if (type) query = query.eq('vehicle_type', type);
    query.then(({ data }) => {
      setCars((data as Car[]) ?? []);
      setLoading(false);
    });
  }, [city, type]);

  const selected = useMemo(() => cars.find((c) => c.id === bookId) ?? null, [cars, bookId]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-neutral-50">{t('fleet_title')}</h1>
      {(city || type) && (
        <p className="mt-2 text-sm text-neutral-400">
          {city}{type ? ` · ${type}` : ''}
        </p>
      )}

      {loading ? (
        <p className="mt-10 text-sm text-neutral-400">...</p>
      ) : cars.length === 0 ? (
        <p className="mt-10 text-sm text-neutral-400">{t('fleet_empty')}</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} onBook={(c) => navigate(`/cars?book=${c.id}`)} />
          ))}
        </div>
      )}

      <section id="book" className="mt-16 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-neutral-50">{t('book_title')}</h2>
        <div className="mt-6">
          <BookingForm car={selected} defaultCity={city || undefined} />
        </div>
      </section>
    </div>
  );
}
