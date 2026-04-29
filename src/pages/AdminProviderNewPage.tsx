import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import ProviderForm from '../components/ProviderForm';

export default function AdminProviderNewPage() {
  const navigate = useNavigate();

  async function handleSubmit(data: any) {
    const payload = {
      ...data,
      categoryId: data.categoryId ? Number(data.categoryId) : undefined,
    };
    await api.post('/admin/providers', payload);
    navigate('/admin');
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Lägg till leverantör</h1>
      <ProviderForm onSubmit={handleSubmit} submitLabel="Skapa leverantör" />
    </div>
  );
}