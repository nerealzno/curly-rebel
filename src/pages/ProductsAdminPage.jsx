import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import './ProductsAdminPage.css';

export default function ProductsAdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', tag: '', img: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, price: parseFloat(form.price) };
    if (editingId) {
      updateProduct(editingId, payload);
      setEditingId(null);
    } else {
      addProduct(payload);
    }
    setForm({ name: '', price: '', tag: '', img: '' });
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({ name: product.name, price: product.price, tag: product.tag, img: product.img });
  };

  return (
    <div className="admin-products-page">
      <h2 className="admin-title">Gestión de Inventario</h2>
      <Card className="product-form-card" hoverable>
        <form onSubmit={handleSubmit} className="product-form">
          <Input label="Nombre" name="name" value={form.name} onChange={handleChange} required />
          <Input label="Precio (€)" type="number" name="price" value={form.price} onChange={handleChange} required />
          <Input label="Etiqueta" name="tag" value={form.tag} onChange={handleChange} />
          <Input label="URL Imagen" name="img" value={form.img} onChange={handleChange} />
          <Button type="submit" variant="primary" className="mt-sm">
            {editingId ? 'Actualizar Producto' : 'Añadir Producto'}
          </Button>
        </form>
      </Card>
      <div className="product-list">
        {products.map((p) => (
          <Card key={p.id} className="product-item" hoverable>
            <div className="product-info">
              <img src={p.img} alt={p.name} className="product-thumb" />
              <div>
                <h4>{p.name}</h4>
                <p>{p.tag}</p>
                <p>{p.price.toFixed(2)} €</p>
              </div>
            </div>
            <div className="product-actions">
              <Button variant="secondary" size="sm" onClick={() => startEdit(p)}>
                Editar
              </Button>
              <Button variant="danger" size="sm" onClick={() => deleteProduct(p.id)}>
                Eliminar
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
