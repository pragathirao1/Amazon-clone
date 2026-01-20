'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';

function SearchResults() {
    const searchParams = useSearchParams();
    const q = searchParams.get('q') || '';
    const category = searchParams.get('category') || 'All';
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            try {
                const url = `/api/products/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`;
                const res = await fetch(url);
                if (res.ok) {
                    const data = await res.json();
                    setProducts(data);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Failed to fetch products", error);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, [q, category]);

    return (
        <div className="product-grid">
            {loading ? (
                <div style={{ padding: '20px' }}>Loading...</div>
            ) : products.length > 0 ? (
                products.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                ))
            ) : (
                <div style={{ padding: '20px' }}>No products found.</div>
            )}
        </div>
    );
}

export default function ProductSearchPage() {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#EAEDED' }}>
            <Header />
            <Suspense fallback={<div>Loading search...</div>}>
                <SearchResults />
            </Suspense>
        </div>
    );
}
