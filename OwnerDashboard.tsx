import { useCallback, useEffect, useState } from 'react';
import { Loader2, Plus, Pencil, Trash2, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useLanguage } from '@/lib/language';
import type { Car } from '@/lib/types';
import StatusBadge from '@/components/StatusBadge';
import CarEditor from '@/components/CarEditor';

export default function OwnerDashboard() {
  const { t } = useLanguage();
  const { session } = useAuth();
  const [cars, setCars] = useState<Car[]>([]);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [busy, setBusy] = useState(true);

  const load = useCallback(async () => {
    if (!session?.user) return;
    setBusy(true);
    const { data } = await supabase
      .from('cars')
      .select('*')
      .order('created_at', { ascending: false });
    // RLS already filters to own rows; keep the guard for clarity.
    setCars(((data as Car[]) ?? []).filter((c) => c.owner_id === session.user.id));
    setBusy(false);
  }, [session?.user?.id]);

  useEffect(() => { load(); }, [load]);

  const deleteCar = async (car: Car) => {
    if (!confirm(`Delete "${car.title}"? This cannot be undone.`)) return;
    await supabase.from('cars').delete().eq('id', car.id);
    load();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-neutral-50">My Cars</h1>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-400">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            New and edited cars are shown publicly after admin approval.
          </p>
        </div>
        <button onClick={() => { setEditingCar(null); setShowEditor(true); }} className="btn-gold">
          <Plus className="h-4 w-4" /> Add New Car
        </button>
      </div>

      {busy ? (
        <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-gold-400" /></div>
      ) : cars.length === 0 ? (
        <p className="mt-10 text-sm text-neutral-400">You have no cars yet. Add your first car to get started.</p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {cars.map((car) => (
            <div key={car.id} className="card-dark flex gap-4 p-4">
              <div className="h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
                {car.photos?.[0] ? (
                  <img src={car.photos[0]} alt={car.title} className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-semibold text-neutral-50">{car.title}</h3>
                  <StatusBadge status={car.status} />
                </div>
                <p className="text-xs text-neutral-400">{car.city} · ${car.price_per_day}{t('per_day')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    onClick={() => { setEditingCar(car); setShowEditor(true); }}
                    className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 px-3 py-1 text-xs text-neutral-300 hover:text-gold-400"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    onClick={() => deleteCar(car)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 px-3 py-1 text-xs text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showEditor && (
        <CarEditor
          car={editingCar}
          onClose={() => setShowEditor(false)}
          onSaved={() => { setShowEditor(false); load(); }}
        />
      )}
    </div>
  );
}
