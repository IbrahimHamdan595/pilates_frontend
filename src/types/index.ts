// ============================================================
// Pelates — Shared TypeScript Types
// ============================================================

export type UserRole = 'admin' | 'trainer' | 'client';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed';
export type PaymentMethod = 'cash' | 'card' | 'bank_transfer' | 'whatsapp_pay';
export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

// ── User ──────────────────────────────────────────────────
export interface User {
  id: string;
  auth_id?: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ── Service ───────────────────────────────────────────────
export interface Service {
  id: string;
  name: string;
  description?: string;
  price: number;
  duration: number; // minutes
  category?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

// ── Trainer ───────────────────────────────────────────────
export interface Trainer {
  id: string;
  user_id: string;
  specialization?: string;
  bio?: string;
  years_experience?: number;
  certifications?: string[];
  image_url?: string;
  is_active: boolean;
  created_at: string;
  users?: Pick<User, 'id' | 'name' | 'email' | 'phone' | 'avatar_url'>;
  availability?: Availability[];
}

// ── Availability ──────────────────────────────────────────
export interface Availability {
  id: string;
  trainer_id: string;
  day_of_week: DayOfWeek;
  start_time: string; // HH:MM
  end_time: string;   // HH:MM
  is_active: boolean;
}

// ── Booking ───────────────────────────────────────────────
export interface Booking {
  id: string;
  user_id: string;
  trainer_id: string;
  service_id: string;
  date: string;        // YYYY-MM-DD
  start_time: string;  // HH:MM
  end_time: string;    // HH:MM
  status: BookingStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
  users?: Pick<User, 'id' | 'name' | 'email' | 'phone'>;
  trainers?: Partial<Trainer>;
  services?: Partial<Service>;
}

// ── Payment ───────────────────────────────────────────────
export interface Payment {
  id: string;
  booking_id?: string;
  user_id: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  reference?: string;
  notes?: string;
  paid_at?: string;
  created_at: string;
  users?: Pick<User, 'id' | 'name' | 'email'>;
  bookings?: Partial<Booking>;
}

// ── Testimonial ───────────────────────────────────────────
export interface Testimonial {
  id: string;
  author_name: string;
  content: string;
  rating: number;
  is_featured: boolean;
  created_at: string;
}

// ── Dashboard Stats ───────────────────────────────────────
export interface DashboardStats {
  totalRevenue: number;
  totalBookings: number;
  activeClients: number;
  thisMonthBookings: number;
  thisMonthRevenue: number;
  lastMonthRevenue: number;
}

// ── API Response ──────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface ApiError {
  success: false;
  statusCode: number;
  message: string | string[];
  timestamp: string;
  path: string;
}

// ── Forms ─────────────────────────────────────────────────
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface BookingFormData {
  service_id: string;
  trainer_id: string;
  date: string;
  start_time: string;
  notes?: string;
}
