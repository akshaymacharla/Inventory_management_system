import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus, Search } from 'lucide-react';

const InventoryView = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', barcode: '', totalQuantity: 0 });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const response = await api.get('/inventory/products');
        setProducts(response.data);
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('/inventory/products', {
                ...newProduct,
                availableQuantity: newProduct.totalQuantity
            });
            setShowModal(false);
            fetchProducts();
        } catch (err) {
            alert('Error adding product');
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode.includes(searchTerm)
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Product Inventory</h2>
                <button className="btn" style={{ width: 'auto' }} onClick={() => setShowModal(true)}>
                    <Plus size={20} style={{ marginRight: '0.5rem' }} /> Add Product
                </button>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Search size={20} color="var(--text-muted)" />
                    <input
                        className="form-input"
                        placeholder="Search by name or barcode..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem' }}>Barcode</th>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Total</th>
                            <th style={{ padding: '1rem' }}>Available</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{product.barcode}</td>
                                <td style={{ padding: '1rem' }}>{product.name}</td>
                                <td style={{ padding: '1rem' }}>{product.totalQuantity}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        color: product.availableQuantity < 5 ? 'var(--danger)' : 'inherit',
                                        fontWeight: product.availableQuantity < 5 ? 'bold' : 'normal'
                                    }}>
                                        {product.availableQuantity}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem',
                                        backgroundColor: product.status === 'ACTIVE' ? 'var(--success)' : 'var(--danger)',
                                        color: 'white'
                                    }}>
                                        {product.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
                        <h3>Add New Product</h3>
                        <form onSubmit={handleAddProduct} style={{ marginTop: '1.5rem' }}>
                            <div className="form-group">
                                <label>Product Name</label>
                                <input className="form-input" onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Barcode</label>
                                <input className="form-input" onChange={e => setNewProduct({ ...newProduct, barcode: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Initial Quantity</label>
                                <input type="number" className="form-input" onChange={e => setNewProduct({ ...newProduct, totalQuantity: parseInt(e.target.value) })} required />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn" style={{ backgroundColor: 'var(--text-muted)' }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InventoryView;
