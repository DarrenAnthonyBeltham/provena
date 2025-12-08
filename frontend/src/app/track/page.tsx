import ProductTracker from '@/components/ProductTracker';

export default function TrackPage() {
  return (
    <main className="max-w-2xl mx-auto">
       <h1 className="text-3xl font-bold mb-6 text-center text-white">Track & Verify</h1>
       <ProductTracker />
    </main>
  );
}