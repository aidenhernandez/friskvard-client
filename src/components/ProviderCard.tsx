import { Link } from 'react-router-dom';
import type { Provider } from '../types';
import { formatPriceRange } from '../utils/formatters';

interface ProviderCardProps {
  provider: Provider;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Link
      to={`/providers/${provider.slug}`}
      className="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{provider.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            {provider.categoryName && (
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                {provider.categoryName}
              </span>
            )}
            {provider.priceRange && (
              <span className="text-sm">{formatPriceRange(provider.priceRange)}</span>
            )}
          </div>
        </div>
      </div>

      {provider.description && (
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{provider.description}</p>
      )}

      <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
        {provider.city && <span>{provider.city}</span>}
        {provider.kommun && provider.kommun !== provider.city && (
          <span>{provider.kommun}</span>
        )}
        {provider.address && <span>{provider.address}</span>}
      </div>
    </Link>
  );
}