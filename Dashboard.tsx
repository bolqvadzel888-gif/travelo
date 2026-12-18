import { Navigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { useLanguage } from '@/lib/language';
import AdminDashboard from '@/pages/AdminDashboard';
import OwnerDashboard from '@/pages/OwnerDashboard';
import CustomerAccount from '@/pages/CustomerAccount';

export default function Dashboard() {
  const { role, loading } = useAuth();
  const { t } = useLanguage();

  if (loading) {
    return <div className="mx-auto max-w-3xl px-4 py-24 text-sm text-neutral-400">...</div>;
  }

  if (role === 'admin') return <AdminDashboard />;
  if (role === 'owner') return <OwnerDashboard />;
  if (role === 'customer') return <CustomerAccount />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center text-sm text-neutral-400">
      {t('nav_signin')} ...
    </div>
  );
}
