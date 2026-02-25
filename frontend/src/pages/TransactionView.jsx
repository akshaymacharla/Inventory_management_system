import React, { useEffect, useState } from 'react';
import api from '../services/api';

const TransactionView = () => {
    const [pending, setPending] = useState([]);
    const [issueData, setIssueData] = useState({ barcode: '', badgeNumber: '', quantity: 1 });

    useEffect(() => {
        fetchPending();
    }, []);

    const fetchPending = async () => {
        const response = await api.get('/transactions/pending');
        setPending(response.data);
    };

    const handleIssue = async (e) => {
        e.preventDefault();
        try {
            await api.post('/transactions/issue', issueData);
            setIssueData({ barcode: '', badgeNumber: '', quantity: 1 });
            fetchPending();
            alert('Stock issued successfully');
        } catch (err) {
            alert(err.response?.data?.message || 'Error issuing stock');
        }
    };

    const handleReturn = async (id) => {
        try {
            await api.post(`/transactions/return/${id}`);
            fetchPending();
            alert('Item returned successfully');
        } catch (err) {
            alert('Error processing return');
        }
    };

    return (
        <div>
            <h2>Inventory Transactions</h2>

            <div className="card" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
                <h3>Issue New Stock</h3>
                <form onSubmit={handleIssue} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px auto', gap: '1rem', alignItems: 'end', marginTop: '1.5rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Barcode</label>
                        <input className="form-input" value={issueData.barcode} onChange={e => setIssueData({ ...issueData, barcode: e.target.value })} required />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Officer Badge #</label>
                        <input className="form-input" value={issueData.badgeNumber} onChange={e => setIssueData({ ...issueData, badgeNumber: e.target.value })} required />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Quantity</label>
                        <input type="number" className="form-input" value={issueData.quantity} onChange={e => setIssueData({ ...issueData, quantity: parseInt(e.target.value) })} required />
                    </div>
                    <button className="btn" type="submit">Issue Item</button>
                </form>
            </div>

            <div className="card">
                <h3>Pending Returns</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem' }}>Officer</th>
                            <th style={{ padding: '1rem' }}>Product</th>
                            <th style={{ padding: '1rem' }}>Qty</th>
                            <th style={{ padding: '1rem' }}>Date Issued</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pending.map(t => (
                            <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{t.officer.name} ({t.officer.badgeNumber})</td>
                                <td style={{ padding: '1rem' }}>{t.product.name}</td>
                                <td style={{ padding: '1rem' }}>{t.quantity}</td>
                                <td style={{ padding: '1rem' }}>{new Date(t.issuedAt).toLocaleString()}</td>
                                <td style={{ padding: '1rem' }}>
                                    <button
                                        onClick={() => handleReturn(t.id)}
                                        style={{
                                            padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--accent)',
                                            color: 'var(--accent)', background: 'transparent', cursor: 'pointer', fontWeight: '500'
                                        }}
                                    >
                                        Return
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {pending.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No items currently issued.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionView;
