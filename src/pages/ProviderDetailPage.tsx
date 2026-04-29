import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import Map from '../components/Map';
import { getDayName, formatTime, formatPriceRange } from '../utils/formatters';
import type { ProviderDetail } from '../types';

export default function ProviderDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [provider, setProvider] = useState<ProviderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    api
      .get(`/providers/${slug}`)
      .then((res) => setProvider(res.data.data))
      .catch(() => setError('Kunde inte ladda leverantören'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-8">Laddar...</div>;
  if (error || !provider) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-red-600">{error || 'Leverantören hittades inte'}</p>
        <Link to="/providers" className="text-blue-600 hover:underline mt-2 inline-block">
          Tillbaka till sökning
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/providers" className="text-blue-600 hover:underline text-sm mb-4 inline-block">
        ← Tillbaka
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{provider.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              {provider.categoryName && (
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {provider.categoryName}
                </span>
              )}
              {provider.priceRange && (
                <span className="text-lg">{formatPriceRange(provider.priceRange)}</span>
              )}
            </div>
          </div>
        </div>

        {provider.description && (
          <p className="text-gray-700 mb-6">{provider.description}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Kontakt</h2>
              <div className="space-y-1 text-sm text-gray-600">
                {provider.address && <p>{provider.address}</p>}
                {(provider.postalCode || provider.city) && (
                  <p>{[provider.postalCode, provider.city].filter(Boolean).join(' ')}</p>
                )}
                {provider.kommun && <p>{provider.kommun}</p>}
                {provider.phone && <p>Tel: {provider.phone}</p>}
                {provider.email && <p>E-post: {provider.email}</p>}
                {provider.website && (
                  <p>
                    <a
                      href={provider.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {provider.website}
                    </a>
                  </p>
                )}
              </div>
            </div>

            {provider.openingHours && provider.openingHours.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Öppettider</h2>
                <div className="space-y-1 text-sm">
                  {provider.openingHours.map((h) => (
                    <div key={h.id} className="flex justify-between text-gray-600">
                      <span>{getDayName(h.dayOfWeek)}</span>
                      <span>
                        {h.isClosed
                          ? 'Stängt'
                          : `${formatTime(h.openTime)} – ${formatTime(h.closeTime)}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {provider.latitude && provider.longitude && (
            <div className="h-64 md:h-auto">
              <Map
                providers={[provider]}
                center={[parseFloat(provider.latitude), parseFloat(provider.longitude)]}
                zoom={14}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}