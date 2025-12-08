'use client';

import { useState } from 'react';
import ProductForm from '@/components/ProductForm';
import QRCodeDisplay from '@/components/QRCodeDisplay';

export default function CreatePage() {
  const [currentProductId, setCurrentProductId] = useState<string | null>(null);

  return (
    <main className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-3xl font-bold mb-6 text-white">Mint New Batch</h1>
        <ProductForm onSuccess={setCurrentProductId} />
      </div>
      
      <div className="flex flex-col justify-center">
        <QRCodeDisplay productId={currentProductId} />
      </div>
    </main>
  );
}