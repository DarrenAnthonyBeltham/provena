'use client';

import { useEffect, useState } from 'react';
import { getStats } from '@/services/api';

export default function DashboardStats() {
    const [stats, setStats] = useState({ total_products: 0, unique_owners: 0 });

    useEffect(() => {
        getStats().then(setStats).catch(console.error);
    }, []);

    return (
        <div className="w-full mb-10">
            <h2 className="text-xl font-bold mb-6 text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Network Analytics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-800/40 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 shadow-xl hover:border-emerald-500/30 transition-all duration-300 group">
                    <p className="text-gray-400 text-sm font-medium mb-1 group-hover:text-emerald-400 transition-colors">Total Batches Tracked</p>
                    <p className="text-4xl font-black text-white">{stats.total_products}</p>
                </div>
                <div className="bg-gray-800/40 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 shadow-xl hover:border-blue-500/30 transition-all duration-300 group">
                    <p className="text-gray-400 text-sm font-medium mb-1 group-hover:text-blue-400 transition-colors">Active Owners</p>
                    <p className="text-4xl font-black text-white">{stats.unique_owners}</p>
                </div>
            </div>
        </div>
    );
}