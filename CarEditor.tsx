import { useEffect, useState, type FormEvent } from 'react';
import { X, Upload, Trash2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/language';
import type { Car } from '@/lib/types';

interface Props {
  car: Car | null;
  onClose: () => void;
  onSaved: () => void;
}

const empty = {
  title: '',
  make: '',
  model: '',
  year: '',
  vehicle_type: 'sedan',
  city: '',
  description: '',
  price_per_day: '',
  transmission: 'Automatic',
  seats: '5',
  photos: [] as string[],
};

export default function CarEditor({ car, onClose, onSaved }: Props) {
  const { t } = useLanguage();
  const [form, setForm] = useState(empty);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (car) {
      setForm({
        title: car.title,
        make: car.make ?? '',
        model: car.model ?? '',
        year: car.year?.toString() ?? '',
        vehicle_type: car.vehicle_type,
        city: car.city,
        description: car.description ?? '',
        price_per_day: car.price_per_day.toString(),
        transmission: car.transmission ?? 'Automatic',
        seats: car.seats?.toString() ?? '5',
        photos: car.photos ?? [],
      });
    } else {
      setForm(empty);
    }
  }, [car]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploading(true);
    setError(null);
    const uploaded: string[] = [];
    for (const file of files) {
      const ext = file.name.split('.').pop() ?? 'jpg';
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from('car-photos').upload(path, file);
      if (error) {
        setError(error.message);
        continue;
      }
      uploaded.push(supabase.storage.from('car-photos').getPublicUrl(path).data.publicUrl);
    }
    setForm((f) => ({ ...f, photos: [...f.photos, ...uploaded] }));
    setUploading(false);
  };

  const removePhoto = (url: string) => {
    setForm((f) => ({ ...f, photos: f.photos.filter((p) => p !== url) }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const payload = {
      title: form.title,
      make: form.make || null,
      model: form.model || null,
      year: form.year ? Number(form.year) : null,
      vehicle_type: form.vehicle_type,
      city: form.city,
      description: form.description || null,
      price_per_day: Number(form.price_per_day),
      transmission: form.transmission || null,
      seats: form.seats ? Number(form.seats) : null,
      photos: form.photos,
    };
    const { error } = car
      ? await supabase.from('cars').update(payload).eq('id', car.id)
      : await supabase.from('cars').insert(payload);
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-neutral-950/80 p-4 backdrop-blur-sm">
      <div className="card-dark my-8 w-full max-w-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-neutral-50">
            {car ? 'Edit Car' : 'Add New Car'}
          </h2>
          <button onClick={onClose} className="rounded-lg p-2 text-neutral-400 hover:text-neutral-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label-dark">Title *</label>
              <input required value={form.title} onChange={set('title')} className="input-dark" placeholder="Toyota Camry 2023" />
            </div>
            <div>
              <label className="label-dark">Make</label>
              <input value={form.make} onChange={set('make')} className="input-dark" placeholder="Toyota" />
            </div>
            <div>
              <label className="label-dark">Model</label>
              <input value={form.model} onChange={set('model')} className="input-dark" placeholder="Camry" />
            </div>
            <div>
              <label className="label-dark">Year</label>
              <input type="number" min="1980" max="2030" value={form.year} onChange={set('year')} className="input-dark" />
            </div>
            <div>
              <label className="label-dark">{t('search_type')} *</label>
              <select value={form.vehicle_type} onChange={set('vehicle_type')} className="input-dark">
                <option value="sedan">{t('type_sedan')}</option>
                <option value="suv">{t('type_suv')}</option>
                <option value="van">{t('type_van')}</option>
                <option value="luxury">{t('type_luxury')}</option>
              </select>
            </div>
            <div>
              <label className="label-dark">{t('book_city')} *</label>
              <input required value={form.city} onChange={set('city')} className="input-dark" placeholder="Tbilisi" />
            </div>
            <div>
              <label className="label-dark">Price per day (USD) *</label>
              <input required type="number" min="1" step="0.01" value={form.price_per_day} onChange={set('price_per_day')} className="input-dark" />
            </div>
            <div>
              <label className="label-dark">Transmission</label>
              <select value={form.transmission} onChange={set('transmission')} className="input-dark">
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
            <div>
              <label className="label-dark">{t('seats_label')}</label>
              <input type="number" min="2" max="20" value={form.seats} onChange={set('seats')} className="input-dark" />
            </div>
            <div className="sm:col-span-2">
              <label className="label-dark">Description</label>
              <textarea rows={3} value={form.description} onChange={set('description')} className="input-dark" />
            </div>
          </div>

          <div>
            <label className="label-dark">Photos</label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-700 px-4 py-6 text-sm text-neutral-400 transition hover:border-gold-500 hover:text-gold-400">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              {uploading ? 'Uploading...' : 'Click to upload photos'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={upload} disabled={uploading} />
            </label>
            {form.photos.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {form.photos.map((url) => (
                  <div key={url} className="group relative h-20 overflow-hidden rounded-lg border border-neutral-800">
                    <img src={url} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(url)}
                      className="absolute end-1 top-1 rounded-full bg-neutral-950/80 p-1 text-red-400 opacity-0 transition group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="btn-gold flex-1">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Car'}
            </button>
            <button type="button" onClick={onClose} className="btn-outline">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
