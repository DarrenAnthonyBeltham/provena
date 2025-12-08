'use client';

import DashboardStats from '@/components/DashboardStats';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="w-full animate-in fade-in duration-500">
      <div className="mb-12 text-center py-10">
        <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 mb-6">
          Supply Chain Trust.
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Real-time tracking powered by Solana Blockchain and High-Performance Database.
        </p>
      </div>

      <DashboardStats />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <Link href="/create" className="group bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-emerald-500 hover:bg-gray-800/80 transition-all duration-300 shadow-lg hover:shadow-emerald-900/20">
          <div className="w-12 h-12 bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
             <span className="text-2xl">🌱</span>
          </div>
          <h3 className="text-xl font-bold mb-2 text-white group-hover:text-emerald-400 transition-colors">Manufacturer</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Mint new product batches on-chain and generate secure QR codes.</p>
        </Link>
        
        <Link href="/logistics" className="group bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:bg-gray-800/80 transition-all duration-300 shadow-lg hover:shadow-blue-900/20">
          <div className="w-12 h-12 bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
             <span className="text-2xl">🚚</span>
          </div>
          <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">Logistics</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Update shipment status, transfer custody, and log location checkpoints.</p>
        </Link>

        <Link href="/track" className="group bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 hover:bg-gray-800/80 transition-all duration-300 shadow-lg hover:shadow-purple-900/20">
          <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
             <span className="text-2xl">🔍</span>
          </div>
          <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">Consumer</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Verify product authenticity and view the complete history timeline.</p>
        </Link>
      </div>
    </main>
  );
}