'use client';

import { useState } from 'react';
import { useWallet, useAnchorWallet } from '@solana/wallet-adapter-react';
import { web3 } from '@project-serum/anchor';
import { getProgram } from '../app/utils/anchor';
import { createProduct } from '@/services/api';

interface Props {
    onSuccess: (id: string) => void;
}

export default function ProductForm({ onSuccess }: Props) {
    const { connected } = useWallet();
    const wallet = useAnchorWallet();
    
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [status, setStatus] = useState('');

    const handleMint = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!connected || !wallet) {
            setStatus('❌ Connect Wallet first');
            return;
        }

        setStatus('⏳ 1/2 Approving on Blockchain...');

        try {
            const program = getProgram(wallet);
            
            const productAccount = web3.Keypair.generate();
            const uid = productAccount.publicKey.toString();

            await program.methods
                .createProduct(uid, location)
                .accounts({
                    product: productAccount.publicKey,
                    signer: wallet.publicKey,
                    systemProgram: web3.SystemProgram.programId,
                })
                .signers([productAccount]) 
                .rpc();

            setStatus('⏳ 2/2 Saving to Database...');

            await createProduct({
                id: uid,
                name: name,
                location: location,
                owner: wallet.publicKey.toString()
            });

            setStatus('✅ Minted & Indexed!');
            onSuccess(uid);

        } catch (error) {
            console.error("Mint Error:", error);
            setStatus('❌ Transaction Failed');
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-white">1. Manufacturer Log</h2>
            <form onSubmit={handleMint} className="flex flex-col gap-4">
                <input 
                    placeholder="Product Name (e.g. Arabica Coffee)" 
                    className="p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-emerald-500"
                    onChange={(e) => setName(e.target.value)}
                />
                <input 
                    placeholder="Location (e.g. Jakarta HQ)" 
                    className="p-3 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-emerald-500"
                    onChange={(e) => setLocation(e.target.value)}
                />
                
                <button 
                    type="submit" 
                    disabled={!connected}
                    className="bg-emerald-500 text-black font-bold p-3 rounded hover:bg-emerald-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {connected ? 'Mint on Solana' : 'Connect Wallet to Mint'}
                </button>
                
                {status && <p className="text-center font-bold text-white mt-2">{status}</p>}
            </form>
        </div>
    );
}