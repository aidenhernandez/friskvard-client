import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProviders } from '../hooks/useProviders';
import { useCategories } from '../hooks/useCategories';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import KommunFilter from '../components/KommunFilter';
import ProviderCard from '../components/ProviderCard';
import Pagination from '../components/Pagination';
import Map from '../components/Map';

export default function ProvidersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const kommun = searchParams.get('kommun') || '';
  const page = Number(searchParams.get('page')) || 1;

  const { data: providers, meta, loading, error } = useProviders({ q, category, kommun, page });
  const { categories } = useCategories();

  function updateParams(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    // Reset to page 1 when filters change
    if (!updates.page) {
      params.delete('page');
    }
    setSearchParams(params);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6 space-y-4">
        <SearchBar
          initialValue={q}
          onSearch={(value) => updateParams({ q: value })}
        />

        <div className="flex flex-wrap items-center gap-4">
          <CategoryFilter
            categories={categories}
            selected={category}
            onChange={(value) => updateParams({ category: value })}
          />
          <KommunFilter
            selected={kommun}
            onChange={(value) => updateParams({ kommun: value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          {loading && <p className="text-gray-500">Laddar leverantörer...</p>}
          {error && <p className="text-red-600">{error}</p>}

          {!loading && providers.length === 0 && (
            <p className="text-gray-500">Inga leverantörer hittades.</p>
          )}

          <div className="space-y-3">
            {providers.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>

          <Pagination
            page={meta.page}
            limit={meta.limit}
            total={meta.total}
            onPageChange={(p) => updateParams({ page: String(p) })}
          />
        </div>

        <div className="hidden lg:block h-[600px] sticky top-6">
          <Map providers={providers} />
        </div>
      </div>
    </div>
  );
}