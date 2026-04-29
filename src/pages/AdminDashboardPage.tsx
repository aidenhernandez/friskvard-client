import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import type { Provider } from '../types';

export default function AdminDashboardPage() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 20;

  useEffect(() => {
    fetchProviders();
  }, [page]);

  async function fetchProviders() {
    setLoading(true);
    try {
      const res = await api.get(`/admin/providers?page=${page}&limit=${limit}`);
      setProviders(res.data.data);
      setTotal(res.data.meta.total);
    } catch {
      // handled by auth redirect
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Vill du verkligen ta bort "${name}"?`)) return;

    try {
      await api.delete(`/admin/providers/${id}`);
      fetchProviders();
    } catch {
      alert('Kunde inte ta bort leverantören');
    }
  }

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Leverantörer</h1>
        <Link
          to="/admin/providers/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Lägg till
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500">Laddar...</p>
      ) : (
        <>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">Namn</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">Kategori</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">Stad</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-gray-600">Åtgärder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {providers.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.categoryName || '—'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.city || '—'}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          p.isActive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {p.isActive ? 'Aktiv' : 'Inaktiv'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/admin/providers/${p.id}/edit`}
                          className="text-sm text-blue-600 hover:underline"
                        >
                          Redigera
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="text-sm text-red-600 hover:underline"
                        >
                          Ta bort
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={page <= 1}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
              >
                Föregående
              </button>
              <span className="text-sm text-gray-600">
                Sida {page} av {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
              >
                Nästa
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}