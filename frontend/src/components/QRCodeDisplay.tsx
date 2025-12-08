'use client';

import { getQRUrl } from '@/services/api';

interface Props {
    productId: string | null;
}

export default function QRCodeDisplay({ productId }: Props) {
    return (
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold mb-4 text-white">2. QR Label</h2>
            {productId ? (
                <img src={getQRUrl(productId)} alt="Product QR" className="border-4 border-white rounded-lg" />
            ) : (
                <div className="w-48 h-48 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500">
                    No QR Generated
                </div>
            )}
        </div>
    );
}