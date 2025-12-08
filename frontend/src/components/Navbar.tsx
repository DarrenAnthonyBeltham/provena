'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import dynamic from 'next/dynamic';

const WalletButton = dynamic(
    async () => (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton,
    { ssr: false }
);

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path 
        ? "text-emerald-400 font-bold border-b-2 border-emerald-400 pb-1" 
        : "text-gray-400 hover:text-white transition-colors pb-1";

    return (
        <nav className="w-full bg-gray-800/50 backdrop-blur-md border-b border-gray-700 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                <Link href="/" className="flex items-center">
                    <Image 
                        src="/provena-logo.svg"
                        alt="Provena Logo"
                        width={160}
                        height={45}
                        className="object-contain"
                        priority
                    />
                </Link>
                
                <div className="hidden md:flex items-center gap-8 font-medium">
                    <Link href="/" className={isActive('/')}>Dashboard</Link>
                    <Link href="/create" className={isActive('/create')}>Create</Link>
                    <Link href="/logistics" className={isActive('/logistics')}>Logistics</Link>
                    <Link href="/track" className={isActive('/track')}>Track</Link>
                </div>

                <div>
                    <WalletButton style={{ 
                        height: '40px', 
                        backgroundColor: '#059669', 
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600'
                    }} />
                </div>
            </div>
        </nav>
    );
}