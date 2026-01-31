// src/pages/ItemEditPage.jsx
import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:3000/api/item';

export default function ItemEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const nameRef = useRef(null);
  const categoryRef = useRef(null);
  const priceRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setError('Invalid item ID');
      setLoading(false);
      return;
    }

    const loadItem = async () => {
      try {
        const res = await fetch(`${API_BASE}/${id}`);
        if (!res.ok) throw new Error('Failed to load item');
        const data = await res.json();

        if (nameRef.current) nameRef.current.value = data.itemName || '';
        if (categoryRef.current) categoryRef.current.value = data.itemCategory || 'Stationary';
        if (priceRef.current) priceRef.current.value = data.itemPrice || '';

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  const handleUpdate = async () => {
    setSaving(true);
    setError(null);

    try {
      const payload = {
        name: nameRef.current?.value?.trim(),
        category: categoryRef.current?.value,
        price: Number(priceRef.current?.value || 0),
      };

      if (!payload.name || isNaN(payload.price) || payload.price < 0) {
        throw new Error('Name required + valid price ≥ 0');
      }

      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Update failed');

      alert('Item updated');
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-24 text-slate-400">Loading...</div>;

  return (
    <div className="min-h-screen py-16 px-4 flex items-start justify-center">
      <div className="glass-card p-10 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-white mb-10 text-center">Edit Item</h2>

        {error && <div className="error-message mb-8">{error}</div>}

        <div className="space-y-7">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Name</label>
            <input ref={nameRef} type="text" className="input" />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">Category</label>
            <select ref={categoryRef} className="input bg-transparent">
              <option value="Stationary">Stationary</option>
              <option value="Kitchenware">Kitchenware</option>
              <option value="Appliance">Appliance</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">Price</label>
            <input
              ref={priceRef}
              type="number"
              step="0.01"
              min="0"
              className="input"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleUpdate}
              disabled={saving}
              className="btn-primary flex-1"
            >
              {saving ? 'Saving...' : 'Update Item'}
            </button>

            <button
              onClick={() => navigate('/')}
              disabled={saving}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}