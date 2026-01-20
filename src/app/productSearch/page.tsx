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
        <div className="main-container">
            <div className="sidebar">
                <h3>Delivery Day</h3>
                <label className="filter-item"><input type="checkbox" /> Get It by Tomorrow</label>

                <h3>Customer Reviews</h3>
                <div className="filter-item">★★★★☆ & Up</div>
                <div className="filter-item">★★★☆☆ & Up</div>
                <div className="filter-item">★★☆☆☆ & Up</div>

                <h3>Price</h3>
                <div className="filter-item">Under $25</div>
                <div className="filter-item">$25 to $50</div>
                <div className="filter-item">$50 to $100</div>
                <div className="filter-item">$100 to $200</div>
                <div className="filter-item">$200 & Above</div>

                <h3>Department</h3>
                <div
                    className={`filter-item ${category === 'Books' ? 'filter-active' : ''}`}
                    onClick={() => {
                        const newParams = new URLSearchParams(searchParams.toString());
                        newParams.set('category', 'Books');
                        window.location.search = newParams.toString();
                    }}
                >
                    Books
                </div>
                <div
                    className={`filter-item ${category === 'Home & Kitchen' ? 'filter-active' : ''}`}
                    onClick={() => {
                        const newParams = new URLSearchParams(searchParams.toString());
                        newParams.set('category', 'Home & Kitchen');
                        window.location.search = newParams.toString();
                    }}
                >
                    Home & Kitchen
                </div>
                <div
                    className={`filter-item ${category === 'Fashion' ? 'filter-active' : ''}`}
                    onClick={() => {
                        const newParams = new URLSearchParams(searchParams.toString());
                        newParams.set('category', 'Fashion');
                        window.location.search = newParams.toString();
                    }}
                >
                    Fashion
                </div>
                <div
                    className={`filter-item ${category === 'Electronics' ? 'filter-active' : ''}`}
                    onClick={() => {
                        const newParams = new URLSearchParams(searchParams.toString());
                        newParams.set('category', 'Electronics');
                        window.location.search = newParams.toString();
                    }}
                >
                    Electronics
                </div>
                <div
                    className={`filter-item ${category === 'All' ? 'filter-active' : ''}`}
                    onClick={() => {
                        const newParams = new URLSearchParams(searchParams.toString());
                        newParams.delete('category');
                        window.location.search = newParams.toString();
                    }}
                    style={{ marginTop: '10px', fontWeight: 'bold' }}
                >
                    Clear Filter
                </div>
            </div>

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
