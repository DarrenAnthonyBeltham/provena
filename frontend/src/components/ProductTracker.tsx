'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { getProduct, getCertificateUrl } from '@/services/api';
import { useAnchorWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { getProgram } from '../app/utils/anchor';

export default function ProductTracker() {
    const wallet = useAnchorWallet();
    const [searchId, setSearchId] = useState('');
    const [history, setHistory] = useState<Product | null>(null);
    const [verificationStatus, setVerificationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSearch = async () => {
        setVerificationStatus('idle'); 
        try {
            const data = await getProduct(searchId);
            setHistory(data);
        } catch (error) {
            console.error("Failed to fetch product from DB:", error);
            setHistory(null);
        }
    };

    const handleVerifyOnChain = async () => {
        if (!history || !wallet) return;

        setVerificationStatus('loading');
        try {
            const program = getProgram(wallet);
            const productPubkey = new PublicKey(history.id);
            const onChainData: any = await program.account.product.fetch(productPubkey);

            const ownersMatch = onChainData.owner.toString() === history.owner;
            const locationsMatch = onChainData.location === history.location;

            if (ownersMatch && locationsMatch) {
                setVerificationStatus('success');
            } else {
                console.error("Data mismatch!", { onChain: onChainData, db: history });
                setVerificationStatus('error');
            }

        } catch (error) {
            console.error("Verification failed:", error);
            setVerificationStatus('error');
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 md:col-span-2 text-white">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-2xl font-bold">3. Public Tracking</h2>
                <div className="flex gap-2 w-full md:w-auto">
                    <input 
                        placeholder="Search Batch ID (Public Key)..."
                        className="flex-grow md:w-64 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm focus:outline-none focus:border-blue-500"
                        onChange={(e) => setSearchId(e.target.value)}
                    />
                    <button onClick={handleSearch} className="text-sm bg-blue-600 px-4 py-2 rounded hover:bg-blue-500 transition font-bold">
                        Search
                    </button>
                </div>
            </div>
          
            {history ? (
                <div className="space-y-6">
                    {/* Product Details Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xl">📦</div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Product Name</p>
                                <p className="text-lg font-medium truncate" title={history.name}>{history.name}</p>
                            </div>
                        </div>
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl">📍</div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Current Location</p>
                                <p className="text-lg font-medium truncate" title={history.location}>{history.location}</p>
                            </div>
                        </div>
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-xl">👤</div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Current Owner</p>
                                <p className="text-sm font-mono text-gray-300 truncate" title={history.owner}>
                                    {history.owner.substring(0, 6)}...{history.owner.substring(history.owner.length - 6)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Verification Section */}
                    <div className="border-t border-gray-700 pt-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-gray-900 p-4 rounded-lg">
                            <div>
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    Blockchain Verification
                                    {verificationStatus === 'success' && <span className="text-emerald-400">✅ Authentic</span>}
                                    {verificationStatus === 'error' && <span className="text-red-400">❌ Mismatch or Error</span>}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    Compare this data directly with the immutable record on the Solana blockchain.
                                </p>
                            </div>
                            
                            {!wallet ? (
                                <p className="text-sm text-yellow-400 bg-yellow-400/10 px-3 py-2 rounded-md">
                                    ⚠️ Connect Wallet to Verify
                                </p>
                            ) : (
                                <button 
                                    onClick={handleVerifyOnChain} 
                                    disabled={verificationStatus === 'loading' || verificationStatus === 'success'}
                                    className={`px-4 py-2 rounded-md font-bold text-sm transition flex items-center gap-2
                                        ${verificationStatus === 'success' ? 'bg-emerald-500/20 text-emerald-400 cursor-default' : 
                                          verificationStatus === 'error' ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' :
                                          'bg-emerald-600 text-white hover:bg-emerald-500'}`}
                                >
                                    {verificationStatus === 'loading' ? '⏳ Verifying...' : 
                                     verificationStatus === 'success' ? 'Verified on-chain' : 'Verify on Solana'}
                                </button>
                            )}
                        </div>
                    </div>
                    
                    <a 
                        href={getCertificateUrl(history.id)} 
                        target="_blank"
                        className="block w-full text-center mt-4 bg-gray-700 border border-gray-600 text-white font-bold py-3 rounded-lg hover:bg-gray-600 hover:border-gray-500 transition flex items-center justify-center gap-2"
                    >
                        <span>📄</span> Download Official Certificate
                    </a>
                </div>
            ) : (
                <div className="p-10 text-center text-gray-500 border-2 border-dashed border-gray-700 rounded-xl bg-gray-900/30">
                    <p className="text-xl mb-2">🔍</p>
                    <p>Enter a Product ID (Public Key) above to view its history.</p>
                </div>
            )}
        </div>
    );
}