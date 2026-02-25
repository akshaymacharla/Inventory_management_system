import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import InventoryView from './InventoryView';
import TransactionView from './TransactionView';
import OfficerView from './OfficerView';
import StatsView from './StatsView';

const DashboardPage = () => {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<StatsView />} />
                    <Route path="/inventory" element={<InventoryView />} />
                    <Route path="/transactions" element={<TransactionView />} />
                    <Route path="/officers" element={<OfficerView />} />
                </Routes>
            </main>
        </div>
    );
};

export default DashboardPage;
