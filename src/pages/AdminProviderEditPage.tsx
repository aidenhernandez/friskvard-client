import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/client';
import ProviderForm from '../components/ProviderForm';

export default function AdminProviderEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    api
      .get(`/admin/providers`)
      .then((res) => {
        const provider = res.data.data.find((p: any) => p.id === id);
        if (provider) {
          setInitialData({
            name: provider.name || '',
            description: provider.description || '',
            categoryId: provider.categoryId || '',
            email: provider.email || '',
            phone: provider.phone || '',
            website: provider.website || '',
            address: provider.address || '',
            postalCode: provider.postalCode || '',
            city: provider.city || '',
            kommun: provider.kommun || '',
            latitude: provider.latitude || '',
            longitude: provider.longitude || '',
            priceRange: provider.priceRange || '',
          });
        } else {
          setError('Leverantören hittades inte');
        }
      })
      .catch(() => setError('Kunde inte ladda leverantören'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(data: any) {
    const payload = {
      ...data,
      categoryId: data.categoryId ? Number(data.categoryId) : undefined,
    };
    await api.put(`/admin/providers/${id}`, payload);
    navigate('/admin');
  }

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-6">Laddar...</div>;
  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <p className="text-red-600">{error}</p>
        <Link to="/admin" className="text-blue-600 hover:underline mt-2 inline-block">
          Tillbaka
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Redigera leverantör</h1>
      <ProviderForm
        initialData={initialData}
        onSubmit={handleSubmit}
        submitLabel="Spara ändringar"
      />
    </div>
  );
}