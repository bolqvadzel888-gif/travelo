import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

export default function RoleRoute({ children }: { children: ReactNode }) {
  const { session, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center text-sm text-neutral-400">...</div>
    );
  }

  if (!session) {
    return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  }

  if (role !== 'admin' && role !== 'owner') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="font-display text-2xl font-bold text-neutral-50">Access restricted</p>
        <p className="mt-2 text-sm text-neutral-400">
          This area is for TRAVELO staff. Customers can manage their bookings from their account page.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
