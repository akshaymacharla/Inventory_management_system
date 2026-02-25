import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { UserPlus } from 'lucide-react';

const OfficerView = () => {
    const [officers, setOfficers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newOfficer, setNewOfficer] = useState({ name: '', badgeNumber: '', department: '', phone: '' });

    useEffect(() => {
        fetchOfficers();
    }, []);

    const fetchOfficers = async () => {
        const response = await api.get('/officers');
        setOfficers(response.data);
    };

    const handleAddOfficer = async (e) => {
        e.preventDefault();
        try {
            await api.post('/officers', newOfficer);
            setShowModal(false);
            fetchOfficers();
        } catch (err) {
            alert('Error adding officer');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Officer Directory</h2>
                <button className="btn" style={{ width: 'auto' }} onClick={() => setShowModal(true)}>
                    <UserPlus size={20} style={{ marginRight: '0.5rem' }} /> Add Officer
                </button>
            </div>

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem' }}>Badge #</th>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Department</th>
                            <th style={{ padding: '1rem' }}>Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {officers.map(officer => (
                            <tr key={officer.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{officer.badgeNumber}</td>
                                <td style={{ padding: '1rem' }}>{officer.name}</td>
                                <td style={{ padding: '1rem' }}>{officer.department}</td>
                                <td style={{ padding: '1rem' }}>{officer.phone}</td>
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
                        <h3>Register Officer</h3>
                        <form onSubmit={handleAddOfficer} style={{ marginTop: '1.5rem' }}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input className="form-input" onChange={e => setNewOfficer({ ...newOfficer, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Badge Number</label>
                                <input className="form-input" onChange={e => setNewOfficer({ ...newOfficer, badgeNumber: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Department</label>
                                <input className="form-input" onChange={e => setNewOfficer({ ...newOfficer, department: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input className="form-input" onChange={e => setNewOfficer({ ...newOfficer, phone: e.target.value })} required />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn" style={{ backgroundColor: 'var(--text-muted)' }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn">Register</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OfficerView;
