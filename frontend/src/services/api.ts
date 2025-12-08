import { Product } from '@/types';

const API_URL = 'http://localhost:8080/api';

export const createProduct = async (product: Product) => {
    await fetch(`${API_URL}/product`, {
        method: 'POST',
        body: JSON.stringify(product),
    });
};

export const getProduct = async (id: string): Promise<Product> => {
    const res = await fetch(`${API_URL}/product?id=${id}`);
    return res.json();
};

export const updateLocation = async (id: string, newLocation: string) => {
    await fetch(`${API_URL}/product/update`, {
        method: 'POST',
        body: JSON.stringify({ id, new_location: newLocation }),
    });
};

export const getStats = async () => {
    const res = await fetch(`${API_URL}/stats`);
    return res.json();
};

export const getQRUrl = (id: string) => `${API_URL}/qr?id=${id}`;
export const getCertificateUrl = (id: string) => `${API_URL}/certificate?id=${id}`;