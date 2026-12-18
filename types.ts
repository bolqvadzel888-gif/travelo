export type UserRole = 'admin' | 'owner';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: UserRole;
  created_at: string;
}

export type CarStatus = 'pending' | 'approved' | 'rejected';
export type BookingStatus = 'pending' | 'approved' | 'rejected';
export type ServiceType = 'car_rental' | 'transfer' | 'experience';

export interface Car {
  id: string;
  owner_id: string | null;
  title: string;
  make: string | null;
  model: string | null;
  year: number | null;
  vehicle_type: string;
  city: string;
  description: string | null;
  price_per_day: number;
  photos: string[];
  transmission: string | null;
  seats: number | null;
  status: CarStatus;
  featured: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  car_id: string | null;
  service_type: ServiceType;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  city: string | null;
  pickup_location: string | null;
  dropoff_location: string | null;
  pickup_date: string | null;
  return_date: string | null;
  message: string | null;
  status: BookingStatus;
  admin_notes: string | null;
  created_at: string;
}

export interface SiteSettings {
  id: number;
  company_name: string;
  tagline: string | null;
  contact_name: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  whatsapp: string | null;
  address: string | null;
}
