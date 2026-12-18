import { useCallback, useEffect, useState } from 'react';
import { Loader2, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useLanguage } from '@/lib/language';
import type { Booking } from '@/lib/types';
import StatusBadge from '@/components/StatusBadge';

export default function CustomerAccount() {
  const { t } = useLanguage();
  const { session } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [busy, setBusy] = useState(true);

  const load = useCallback(async () => {
    if (!session?.user) return;
    setBusy(true);
    const { data } = await supabase
      .from('bookings')
      .select('*')
      .eq('owner_id', session.user.id)
      .order('created_at', { ascending: false });
    setBookings((data as Booking[]) ?? []);
    setBusy(false);
  }, [session?.user?.id]);

  useEffect(() => { load(); }, [load]);

  const cancel = async (b: Booking) => {
    if (!confirm('Cancel this booking request?')) return;
    await supabase.from('bookings').delete().eq('id', b.id);
    load();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-neutral-50">My Bookings</h1>
      <p className="mt-1 text-sm text-neutral-400">{session?.user?.email}</p>

      {busy ? (
        <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-gold-400" /></div>
      ) : bookings.length === 0 ? (
        <p className="mt-10 text-sm text-neutral-400">You have no booking requests yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="card-dark p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-neutral-50">
                      {b.service_type === 'car_rental' ? t('service_car_rental') : b.service_type === 'transfer' ? t('service_transfer') : t('service_experience')}
                    </h3>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-1 text-sm text-neutral-400">
                    {b.city}
                    {b.pickup_date ? ` · ${b.pickup_date}${b.return_date ? ` → ${b.return_date}` : ''}` : ''}
                  </p>
                  {b.message && <p className="mt-2 text-sm italic text-neutral-400">"{b.message}"</p>}
                </div>
                {b.status === 'pending' && (
                  <button
                    onClick={() => cancel(b)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
