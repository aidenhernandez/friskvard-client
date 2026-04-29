import { useState, useEffect } from 'react';
import api from '../api/client';
import type { Provider, PaginatedResponse } from '../types';

interface ProviderFilters {
  q?: string;
  category?: string;
  kommun?: string;
  page?: number;
  limit?: number;
}

export function useProviders(filters: ProviderFilters = {}) {
  const [data, setData] = useState<Provider[]>([]);
  const [meta, setMeta] = useState({ page: 1, limit: 20, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProviders() {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (filters.q) params.set('q', filters.q);
        if (filters.category) params.set('category', filters.category);
        if (filters.kommun) params.set('kommun', filters.kommun);
        params.set('page', String(filters.page || 1));
        params.set('limit', String(filters.limit || 20));

        const res = await api.get<PaginatedResponse<Provider>>(`/providers?${params}`);

        if (!cancelled) {
          setData(res.data.data);
          setMeta(res.data.meta);
        }
      } catch (err) {
        if (!cancelled) {
          setError('Failed to load providers');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProviders();

    return () => {
      cancelled = true;
    };
  }, [filters.q, filters.category, filters.kommun, filters.page, filters.limit]);

  return { data, meta, loading, error };
}