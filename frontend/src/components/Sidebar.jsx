import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, RefreshCw, Users, ShieldAlert, LogOut } from 'lucide-react';

const Sidebar = () => {
    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    return (
        <div className="sidebar">
            <h2 style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>IMS Admin</h2>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <NavLink
                    to="/dashboard"
                    end
                    style={({ isActive }) => ({
                        display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                        borderRadius: '0.5rem', textDecoration: 'none', color: 'inherit',
                        backgroundColor: isActive ? 'var(--accent)' : 'transparent'
                    })}
                >
                    <LayoutDashboard size={20} /> Dashboard
                </NavLink>
                <NavLink
                    to="/dashboard/inventory"
                    style={({ isActive }) => ({
                        display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                        borderRadius: '0.5rem', textDecoration: 'none', color: 'inherit',
                        backgroundColor: isActive ? 'var(--accent)' : 'transparent'
                    })}
                >
                    <Package size={20} /> Inventory
                </NavLink>
                <NavLink
                    to="/dashboard/transactions"
                    style={({ isActive }) => ({
                        display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                        borderRadius: '0.5rem', textDecoration: 'none', color: 'inherit',
                        backgroundColor: isActive ? 'var(--accent)' : 'transparent'
                    })}
                >
                    <RefreshCw size={20} /> Issue / Return
                </NavLink>
                <NavLink
                    to="/dashboard/officers"
                    style={({ isActive }) => ({
                        display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                        borderRadius: '0.5rem', textDecoration: 'none', color: 'inherit',
                        backgroundColor: isActive ? 'var(--accent)' : 'transparent'
                    })}
                >
                    <Users size={20} /> Officers
                </NavLink>
                <button
                    onClick={handleLogout}
                    style={{
                        marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                        borderRadius: '0.5rem', border: 'none', background: 'transparent', color: '#f87171',
                        cursor: 'pointer', textAlign: 'left', fontWeight: '500'
                    }}
                >
                    <LogOut size={20} /> Logout
                </button>
            </nav>
        </div>
    );
};

export default Sidebar;
