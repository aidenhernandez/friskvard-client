import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import { useCategories } from '../hooks/useCategories';

export default function HomePage() {
  const navigate = useNavigate();
  const { categories } = useCategories();

  function handleSearch(q: string) {
    navigate(`/providers?q=${encodeURIComponent(q)}`);
  }

  function handleCategoryClick(slug: string) {
    navigate(`/providers?category=${slug}`);
  }

  return (
    <div>
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Hitta din friskvårdsleverantör</h1>
          <p className="text-blue-100 mb-8">
            Sök bland hundratals gym, yogastudios, massörer och andra friskvårdsleverantörer som accepterar friskvårdsbidrag.
          </p>
          <SearchBar onSearch={handleSearch} placeholder="Sök gym, yoga, massage..." />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Kategorier</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className="bg-white border border-gray-200 rounded-lg p-4 text-center hover:shadow-md hover:border-blue-300 transition-all"
            >
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}