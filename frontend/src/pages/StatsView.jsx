import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Package, RefreshCw, AlertTriangle, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StatsView = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        availableStock: 0,
        pendingReturns: 0,
        totalOfficers: 0
    });
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        const prodRes = await api.get('/inventory/products');
        const transRes = await api.get('/transactions/pending');
        const offRes = await api.get('/officers');

        const products = prodRes.data;
        setStats({
            totalProducts: products.length,
            availableStock: products.reduce((acc, curr) => acc + curr.availableQuantity, 0),
            pendingReturns: transRes.data.length,
            totalOfficers: offRes.data.length
        });

        setChartData(products.slice(0, 5).map(p => ({
            name: p.name,
            available: p.availableQuantity,
            total: p.totalQuantity
        })));
    };

    return (
        <div>
            <h2 style={{ marginBottom: '2rem' }}>Administrative Dashboard</h2>

            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '3rem' }}>
                <StatCard icon={<Package color="var(--accent)" />} label="Total Items" value={stats.totalProducts} />
                <StatCard icon={<RefreshCw color="var(--success)" />} label="Available Stock" value={stats.availableStock} />
                <StatCard icon={<AlertTriangle color="var(--danger)" />} label="Pending Returns" value={stats.pendingReturns} />
                <StatCard icon={<Users color="var(--warning)" />} label="Officers" value={stats.totalOfficers} />
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1.5rem' }}>Stock Levels (Top 5 Items)</h3>
                <div style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="available" fill="var(--accent)" name="Available" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="card" style={{ flex: 1, display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: '#f1f5f9' }}>
            {icon}
        </div>
        <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{label}</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{value}</p>
        </div>
    </div>
);

export default StatsView;
