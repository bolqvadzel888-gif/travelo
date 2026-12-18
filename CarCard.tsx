import { Car as CarIcon, Snowflake, Fuel, Users } from 'lucide-react';
import type { Car } from '@/lib/types';
import { useLanguage } from '@/lib/language';

const typeKey: Record<string, string> = {
  sedan: 'type_sedan',
  suv: 'type_suv',
  van: 'type_van',
  luxury: 'type_luxury',
};

export default function CarCard({ car, onBook }: { car: Car; onBook: (car: Car) => void }) {
  const { t } = useLanguage();
  const photo = car.photos?.[0];
  const typeLabel = typeKey[car.vehicle_type] ? t(typeKey[car.vehicle_type]) : car.vehicle_type;

  return (
    <div className="card-dark group overflow-hidden transition hover:border-gold-500/40 hover:shadow-xl hover:shadow-gold-950/20">
      <div className="relative h-48 overflow-hidden bg-neutral-800">
        {photo ? (
          <img
            src={photo}
            alt={car.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-600">
            <CarIcon className="h-12 w-12" />
          </div>
        )}
        <span className="absolute top-3 start-3 rounded-full bg-neutral-950/80 px-3 py-1 text-xs font-medium text-gold-400 backdrop-blur">
          {typeLabel}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-neutral-50">{car.title}</h3>
            <p className="mt-0.5 text-xs text-neutral-400">
              {car.city}
              {car.year ? ` · ${car.year}` : ''}
            </p>
          </div>
          <div className="text-end">
            <span className="font-display text-xl font-bold text-gold-400">${car.price_per_day}</span>
            <span className="text-xs text-neutral-400"> {t('per_day')}</span>
          </div>
        </div>
        {car.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-400">{car.description}</p>
        )}
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-neutral-400">
          {car.seats && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-gold-500" /> {car.seats} {t('seats_label')}
            </span>
          )}
          {car.transmission && (
            <span className="inline-flex items-center gap-1.5">
              <Fuel className="h-3.5 w-3.5 text-gold-500" /> {car.transmission}
            </span>
          )}
          {car.vehicle_type === 'suv' && (
            <span className="inline-flex items-center gap-1.5">
              <Snowflake className="h-3.5 w-3.5 text-gold-500" /> AWD
            </span>
          )}
        </div>
        <button onClick={() => onBook(car)} className="btn-gold mt-5 w-full">
          {t('book_now')}
        </button>
      </div>
    </div>
  );
}
