// src/pages/ItemsPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:3000/api/item';

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    perPage: 10,
  });

  const [form, setForm] = useState({
    name: '',
    category: 'Stationary',
    price: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchItems = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}?page=${page}&limit=${pagination.perPage}`);
      if (!res.ok) throw new Error('Failed to load items');
      const data = await res.json();
      setItems(data.items || []);
      setPagination(data.pagination || pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems(1);
  }, []);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      alert('Name and price are required');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          category: form.category,
          price: Number(form.price),
        }),
      });

      if (!res.ok) throw new Error('Failed to add item');

      setForm({ name: '', category: 'Stationary', price: '' });
      fetchItems(pagination.currentPage);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      fetchItems(pagination.currentPage);
    } catch (err) {
      alert(err.message);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && !loading) {
      fetchItems(newPage);
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        

        {/* Add Form */}
        <div className="glass-card p-10 mb-16">
          <h2 className="section-title text-center">Add New Item</h2>

          <form onSubmit={handleAddItem} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <input
              name="name"
              value={form.name}
              onChange={handleInputChange}
              placeholder="Item name"
              className="input"
              required
            />
            <select
              name="category"
              value={form.category}
              onChange={handleInputChange}
              className="input bg-transparent"
            >
              <option value="Stationary">Stationary</option>
              <option value="Kitchenware">Kitchenware</option>
              <option value="Appliance">Appliance</option>
            </select>
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={handleInputChange}
              placeholder="Price"
              className="input"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center justify-center gap-2"
            >
              {loading ? 'Adding...' : 'Add Item'}
            </button>
          </form>
        </div>

        {/* Items Table */}
        <div className="glass-card overflow-hidden">
          <div className="px-10 py-8 bg-white/5 border-b border-white/10">
            <h2 className="text-3xl font-bold text-white">Items</h2>
          </div>

          {error && <div className="error-message mx-8 my-6">{error}</div>}

          {loading ? (
            <div className="py-24 text-center text-slate-400">
              <div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-6"></div>
              Loading...
            </div>
          ) : items.length === 0 ? (
            <div className="py-24 text-center text-slate-400 text-xl">
              No items yet. Add one above!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="table-head">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="table-row">
                      <td className="font-mono text-slate-400 text-sm">{item._id}</td>
                      <td className="text-white font-medium">{item.itemName}</td>
                      <td className="text-slate-300">{item.itemCategory}</td>
                      <td className="text-teal-300 font-medium">
                        ${Number(item.itemPrice).toFixed(2)}
                      </td>
                      <td className="flex gap-6">
                        <Link
                          to={`/items/${item._id}`}
                          className="action-link action-edit"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="action-link action-delete"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="px-10 py-6 bg-white/5 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1 || loading}
                className="btn-secondary px-6 py-3"
              >
                Previous
              </button>

              <span className="text-slate-300">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>

              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages || loading}
                className="btn-secondary px-6 py-3"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}