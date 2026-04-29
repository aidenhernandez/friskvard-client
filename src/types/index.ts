export interface Provider {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  categoryId: number | null;
  categoryName: string | null;
  categorySlug: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  address: string | null;
  postalCode: string | null;
  city: string | null;
  kommun: string | null;
  latitude: string | null;
  longitude: string | null;
  priceRange: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface ProviderDetail extends Provider {
  openingHours: OpeningHour[];
}

export interface OpeningHour {
  id: number;
  providerId: string;
  dayOfWeek: number;
  openTime: string | null;
  closeTime: string | null;
  isClosed: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Kommun {
  kommun: string;
  count: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface SingleResponse<T> {
  data: T;
}

export interface AdminSession {
  authenticated: boolean;
  adminId?: string;
  adminEmail?: string;
}