import { useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import { Plus, Pencil, Trash2, X, Check, ImageOff } from 'lucide-react';
import './AdminPages.css';

const EMPTY = { name: '', price: '', tag: '', img: '' };

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY);
    setShowForm(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, price: String(p.price), tag: p.tag, img: p.img });
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, price: parseFloat(form.price) };
    if (editingId) {
      updateProduct(editingId, payload);
      showToast('Producto actualizado correctamente');
    } else {
      addProduct(payload);
      showToast('Producto añadido al catálogo');
    }
    setShowForm(false);
    setForm(EMPTY);
    setEditingId(null);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Eliminar "${name}"?`)) {
      deleteProduct(id);
      showToast(`"${name}" eliminado`, 'error');
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.tag?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div className={`admin-toast ${toast.type}`}>
          {toast.type === 'success' ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}

      <div className="admin-page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <h1 className="admin-page-title">Inventario</h1>
          <p className="admin-page-subtitle">{products.length} productos en catálogo</p>
        </div>
        <button className="admin-btn-primary" onClick={openCreate}>
          <Plus size={16} /> Nuevo Producto
        </button>
      </div>

      {/* Search */}
      <div className="admin-search-bar">
        <input
          type="text"
          placeholder="Buscar por nombre o etiqueta…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="admin-search-input"
        />
      </div>

      {/* Product table */}
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Etiqueta</th>
              <th>Precio</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan="5" className="empty-row">No hay productos que coincidan</td></tr>
            )}
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.img ? (
                    <img src={p.img} alt={p.name} className="product-table-thumb"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="product-table-thumb-placeholder"><ImageOff size={16} /></div>
                  )}
                </td>
                <td><strong>{p.name}</strong></td>
                <td><span className="tag-pill">{p.tag}</span></td>
                <td><strong>{Number(p.price).toFixed(2)}€</strong></td>
                <td>
                  <div className="action-btns">
                    <button className="icon-btn edit" onClick={() => openEdit(p)} title="Editar">
                      <Pencil size={15} />
                    </button>
                    <button className="icon-btn delete" onClick={() => handleDelete(p.id, p.name)} title="Eliminar">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal form */}
      {showForm && (
        <div className="admin-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingId ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button className="modal-close-btn" onClick={() => setShowForm(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="admin-modal-form">
              <div className="form-group">
                <label>Nombre del producto *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Ej: Shampoo Curl Control" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Precio (€) *</label>
                  <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} required placeholder="22.00" />
                </div>
                <div className="form-group">
                  <label>Etiqueta / Paso</label>
                  <input name="tag" value={form.tag} onChange={handleChange} placeholder="Ej: Paso 1" />
                </div>
              </div>
              <div className="form-group">
                <label>URL de imagen</label>
                <input name="img" value={form.img} onChange={handleChange} placeholder="/images/products/producto.png" />
                {form.img && (
                  <img src={form.img} alt="preview" className="img-preview"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="admin-btn-secondary" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {editingId ? 'Guardar cambios' : 'Añadir producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
