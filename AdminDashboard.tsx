import { useCallback, useEffect, useState } from 'react';
import { Loader2, Plus, Pencil, Trash2, Users, Settings as SettingsIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/language';
import type { Booking, Car, Profile, SiteSettings } from '@/lib/types';
import StatusBadge from '@/components/StatusBadge';
import CarEditor from '@/components/CarEditor';

type Tab = 'bookings' | 'cars' | 'owners' | 'settings';

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<Tab>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [owners, setOwners] = useState<Profile[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [busy, setBusy] = useState(true);
  const [newOwner, setNewOwner] = useState({ email: '', password: '', full_name: '' });
  const [ownerMsg, setOwnerMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    setBusy(true);
    const [b, c, p, s] = await Promise.all([
      supabase.from('bookings').select('*').order('created_at', { ascending: false }),
      supabase.from('cars').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').in('role', ['owner', 'admin']).order('created_at', { ascending: false }),
      supabase.from('settings').select('*').eq('id', 1).maybeSingle(),
    ]);
    setBookings((b.data as Booking[]) ?? []);
    setCars((c.data as Car[]) ?? []);
    setOwners((p.data as Profile[]) ?? []);
    setSettings((s.data as SiteSettings) ?? null);
    setBusy(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const setBookingStatus = async (id: string, status: Booking['status']) => {
    await supabase.from('bookings').update({ status }).eq('id', id);
    load();
  };

  const setCarStatus = async (id: string, status: Car['status']) => {
    await supabase.from('cars').update({ status }).eq('id', id);
    load();
  };

  const deleteCar = async (car: Car) => {
    if (!confirm(`Delete "${car.title}"? This cannot be undone.`)) return;
    await supabase.from('cars').delete().eq('id', car.id);
    load();
  };

  const createOwner = async (e: React.FormEvent) => {
    e.preventDefault();
    setOwnerMsg(null);
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;
    if (!token) {
      setOwnerMsg('Not signed in.');
      return;
    }
    const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-owner`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(newOwner),
    });
    const body = await res.json();
    if (!res.ok) {
      setOwnerMsg(body.error ?? 'Failed to create owner account.');
      return;
    }
    setOwnerMsg(`Owner account created for ${body.email}.`);
    setNewOwner({ email: '', password: '', full_name: '' });
    load();
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const { id: _id, ...fields } = settings;
    await supabase.from('settings').update(fields).eq('id', 1);
    alert('Contact details saved.');
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: 'bookings', label: t('book_title') },
    { key: 'cars', label: t('nav_fleet') },
    { key: 'owners', label: 'Owner Accounts' },
    { key: 'settings', label: 'Site Contact' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-neutral-50">Admin Dashboard</h1>

      <div className="mt-6 flex gap-1 overflow-x-auto rounded-lg bg-neutral-800/60 p-1">
        {tabs.map((tb) => (
          <button
            key={tb.key}
            onClick={() => setTab(tb.key)}
            className={`whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition ${tab === tb.key ? 'bg-gold-500 text-neutral-950' : 'text-neutral-300 hover:text-neutral-50'}`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {busy ? (
        <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-gold-400" /></div>
      ) : (
        <div className="mt-6">
          {tab === 'bookings' && (
            <div className="space-y-4">
              {bookings.length === 0 && <p className="text-sm text-neutral-400">No booking requests yet.</p>}
              {bookings.map((b) => (
                <div key={b.id} className="card-dark p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-neutral-50">{b.customer_name}</h3>
                        <StatusBadge status={b.status} />
                      </div>
                      <p className="mt-1 text-xs text-neutral-400">{b.customer_email} · {b.customer_phone}</p>
                      <p className="mt-2 text-sm text-neutral-300">
                        {b.service_type === 'car_rental' ? t('service_car_rental') : b.service_type === 'transfer' ? t('service_transfer') : t('service_experience')}
                        {b.city ? ` · ${b.city}` : ''}
                        {b.pickup_date ? ` · ${b.pickup_date}${b.return_date ? ` → ${b.return_date}` : ''}` : ''}
                      </p>
                      {(b.pickup_location || b.dropoff_location) && (
                        <p className="text-sm text-neutral-400">{b.pickup_location} → {b.dropoff_location}</p>
                      )}
                      {b.message && <p className="mt-2 text-sm italic text-neutral-400">"{b.message}"</p>}
                    </div>
                    <div className="flex gap-2">
                      {b.status !== 'approved' && (
                        <button onClick={() => setBookingStatus(b.id, 'approved')} className="btn-gold !px-4 !py-2 text-xs">Approve</button>
                      )}
                      {b.status !== 'rejected' && (
                        <button onClick={() => setBookingStatus(b.id, 'rejected')} className="btn-outline !px-4 !py-2 text-xs !border-red-500/40 text-red-400 hover:!border-red-400">Reject</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'cars' && (
            <div>
              <button
                onClick={() => { setEditingCar(null); setShowEditor(true); }}
                className="btn-gold mb-6"
              >
                <Plus className="h-4 w-4" /> Add New Car
              </button>
              <div className="grid gap-4 md:grid-cols-2">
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
                        {car.status !== 'approved' && (
                          <button onClick={() => setCarStatus(car.id, 'approved')} className="rounded-lg border border-emerald-500/40 px-3 py-1 text-xs text-emerald-400 hover:bg-emerald-500/10">Approve</button>
                        )}
                        {car.status !== 'rejected' && (
                          <button onClick={() => setCarStatus(car.id, 'rejected')} className="rounded-lg border border-amber-500/40 px-3 py-1 text-xs text-amber-400 hover:bg-amber-500/10">Reject</button>
                        )}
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
            </div>
          )}

          {tab === 'owners' && (
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="card-dark p-6">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-gold-400" />
                  <h2 className="font-display text-lg font-bold text-neutral-50">Create Owner Account</h2>
                </div>
                <p className="mt-2 text-xs text-neutral-500">Owner accounts are created here only — there is no public registration.</p>
                <form onSubmit={createOwner} className="mt-4 space-y-4">
                  <div>
                    <label className="label-dark">{t('book_name')}</label>
                    <input value={newOwner.full_name} onChange={(e) => setNewOwner((o) => ({ ...o, full_name: e.target.value }))} className="input-dark" />
                  </div>
                  <div>
                    <label className="label-dark">{t('book_email')} *</label>
                    <input type="email" required value={newOwner.email} onChange={(e) => setNewOwner((o) => ({ ...o, email: e.target.value }))} className="input-dark" />
                  </div>
                  <div>
                    <label className="label-dark">Password *</label>
                    <input type="password" required minLength={6} value={newOwner.password} onChange={(e) => setNewOwner((o) => ({ ...o, password: e.target.value }))} className="input-dark" />
                  </div>
                  {ownerMsg && <p className="text-sm text-gold-400">{ownerMsg}</p>}
                  <button type="submit" className="btn-gold w-full">Create Owner</button>
                </form>
              </div>

              <div className="card-dark p-6">
                <h2 className="font-display text-lg font-bold text-neutral-50">Existing Staff Accounts</h2>
                <ul className="mt-4 space-y-3">
                  {owners.map((o) => (
                    <li key={o.id} className="flex items-center justify-between rounded-lg border border-neutral-800 px-4 py-3">
                      <div>
                        <p className="text-sm text-neutral-100">{o.full_name || o.email}</p>
                        <p className="text-xs text-neutral-500">{o.email}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${o.role === 'admin' ? 'bg-gold-500/15 text-gold-400' : 'bg-neutral-700/40 text-neutral-300'}`}>
                        {o.role}
                      </span>
                    </li>
                  ))}
                  {owners.length === 0 && <p className="text-sm text-neutral-400">No owner accounts yet.</p>}
                </ul>
              </div>
            </div>
          )}

          {tab === 'settings' && settings && (
            <div className="card-dark max-w-2xl p-6">
              <div className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5 text-gold-400" />
                <h2 className="font-display text-lg font-bold text-neutral-50">Contact Details Shown on the Site</h2>
              </div>
              <form onSubmit={saveSettings} className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-dark">Contact name</label>
                  <input value={settings.contact_name ?? ''} onChange={(e) => setSettings((s) => s ? { ...s, contact_name: e.target.value } : s)} className="input-dark" />
                </div>
                <div>
                  <label className="label-dark">Phone</label>
                  <input value={settings.contact_phone ?? ''} onChange={(e) => setSettings((s) => s ? { ...s, contact_phone: e.target.value } : s)} className="input-dark" />
                </div>
                <div>
                  <label className="label-dark">Email</label>
                  <input value={settings.contact_email ?? ''} onChange={(e) => setSettings((s) => s ? { ...s, contact_email: e.target.value } : s)} className="input-dark" />
                </div>
                <div>
                  <label className="label-dark">WhatsApp (digits, e.g. 995599000000)</label>
                  <input value={settings.whatsapp ?? ''} onChange={(e) => setSettings((s) => s ? { ...s, whatsapp: e.target.value } : s)} className="input-dark" />
                </div>
                <div className="sm:col-span-2">
                  <label className="label-dark">Address</label>
                  <input value={settings.address ?? ''} onChange={(e) => setSettings((s) => s ? { ...s, address: e.target.value } : s)} className="input-dark" />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-gold">Save Contact Details</button>
                </div>
              </form>
            </div>
          )}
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
