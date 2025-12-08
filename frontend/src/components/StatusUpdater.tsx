'use client';

import { useState } from 'react';
import { useWallet, useAnchorWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { getProgram } from '../app/utils/anchor';
import { updateLocation } from '@/services/api';

export default function StatusUpdater() {
    const { connected } = useWallet();
    const wallet = useAnchorWallet();
    
    const [productId, setProductId] = useState('');
    const [newLocation, setNewLocation] = useState('');
    const [status, setStatus] = useState('');

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!connected || !wallet) {
            setStatus('❌ Connect Wallet first');
            return;
        }

        setStatus('⏳ 1/2 Verifying Ownership...');

        try {
            const program = getProgram(wallet);
            const productPubkey = new PublicKey(productId);

            await program.methods
                .transferCustody(newLocation)
                .accounts({
                    product: productPubkey,
                    signer: wallet.publicKey,
                })
                .rpc();

            setStatus('⏳ 2/2 Syncing Database...');

            await updateLocation(productId, newLocation);

            setStatus('✅ Blockchain State Updated');

        } catch (error) {
            console.error("Update Error:", error);
            setStatus('❌ Failed: You are not the owner.');
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-white">4. Logistics Update</h2>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
                <input 
                    placeholder="Scan Product ID (Public Key)" 
                    className="p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-emerald-500"
                    onChange={(e) => setProductId(e.target.value)}
                />
                <select 
                    className="p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-emerald-500"
                    onChange={(e) => setNewLocation(e.target.value)}
                >
                    <option value="">Select New Location</option>
                    <option value="Warehouse A - Jakarta">Warehouse A - Jakarta</option>
                    <option value="In Transit - Truck 01">In Transit - Truck 01</option>
                    <option value="Port - Surabaya">Port - Surabaya</option>
                </select>
                
                <button 
                    type="submit" 
                    disabled={!connected}
                    className="bg-blue-600 text-white font-bold p-3 rounded hover:bg-blue-500 transition disabled:opacity-50"
                >
                    Confirm Custody Transfer
                </button>
                
                {status && <p className="text-center font-bold text-emerald-400">{status}</p>}
            </form>
        </div>
    );
}