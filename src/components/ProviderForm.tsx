import { useState, useEffect } from 'react';
import { useCategories } from '../hooks/useCategories';

interface ProviderFormData {
  name: string;
  description: string;
  categoryId: number | '';
  email: string;
  phone: string;
  website: string;
  address: string;
  postalCode: string;
  city: string;
  kommun: string;
  latitude: string;
  longitude: string;
  priceRange: string;
}

interface ProviderFormProps {
  initialData?: Partial<ProviderFormData>;
  onSubmit: (data: ProviderFormData) => Promise<void>;
  submitLabel: string;
}

const emptyForm: ProviderFormData = {
  name: '',
  description: '',
  categoryId: '',
  email: '',
  phone: '',
  website: '',
  address: '',
  postalCode: '',
  city: '',
  kommun: '',
  latitude: '',
  longitude: '',
  priceRange: '',
};

export default function ProviderForm({ initialData, onSubmit, submitLabel }: ProviderFormProps) {
  const [form, setForm] = useState<ProviderFormData>({ ...emptyForm, ...initialData });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { categories } = useCategories();

  useEffect(() => {
    if (initialData) {
      setForm({ ...emptyForm, ...initialData });
    }
  }, [initialData]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await onSubmit(form);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg">{error}</div>
      )}

      <div>
        <label className={labelClass}>Namn *</label>
        <input name="name" value={form.name} onChange={handleChange} required className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Beskrivning</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows={3} className={inputClass} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Kategori</label>
          <select name="categoryId" value={form.categoryId} onChange={handleChange} className={inputClass}>
            <option value="">Välj kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Prisklass</label>
          <select name="priceRange" value={form.priceRange} onChange={handleChange} className={inputClass}>
            <option value="">Välj prisklass</option>
            <option value="low">Låg</option>
            <option value="medium">Medel</option>
            <option value="high">Hög</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>E-post</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Telefon</label>
          <input name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Webbplats</label>
        <input name="website" value={form.website} onChange={handleChange} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Adress</label>
        <input name="address" value={form.address} onChange={handleChange} className={inputClass} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Postnummer</label>
          <input name="postalCode" value={form.postalCode} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Stad</label>
          <input name="city" value={form.city} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Kommun</label>
          <input name="kommun" value={form.kommun} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Latitud</label>
          <input name="latitude" value={form.latitude} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Longitud</label>
          <input name="longitude" value={form.longitude} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
      >
        {submitting ? 'Sparar...' : submitLabel}
      </button>
    </form>
  );
}