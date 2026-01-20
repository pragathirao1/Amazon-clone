'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '../../components/Header';
import Image from 'next/image';

import { useCart } from '../../context/CartContext';

function ProductDetailContent() {
    const searchParams = useSearchParams();
    const productId = searchParams.get('productId');
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        if (!productId) {
            setLoading(false);
            return;
        }
        async function fetchProduct() {
            try {
                const res = await fetch(`/api/products/${productId}`);
                if (!res.ok) throw new Error('Product not found');
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.error(error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    }, [productId]);

    if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;
    if (!product) return <div style={{ padding: '20px' }}>Product not found</div>;

    return (
        <div className="detail-container">
            <div className="detail-image">
                <Image
                    src={product.image_url}
                    alt={product.name}
                    width={500}
                    height={500}
                    style={{ objectFit: 'contain' }}
                />
            </div>
            <div className="detail-info">
                <h1 className="detail-title">{product.name}</h1>
                <div className="detail-category">Category: {product.category}</div>
                <div className="product-rating">
                    <span style={{ color: '#ffa41c' }}>
                        {'★'.repeat(Math.round(product.rating))}
                        {'☆'.repeat(5 - Math.round(product.rating))}
                    </span>
                    <span style={{ color: '#007185', marginLeft: '5px' }}>{product.rating} ratings</span>
                </div>
                <div className="horizontal-line"></div>
                <div className="detail-price">
                    <sup>$</sup>{Math.floor(product.price)}<sup>{(product.price % 1).toFixed(2).substring(2)}</sup>
                </div>
                <div style={{ lineHeight: '1.6', color: '#333' }}>
                    {product.description}
                </div>
                <button
                    className="add-to-cart"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default function ProductDetailPage() {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
            <Header />
            <Suspense fallback={<div>Loading details...</div>}>
                <ProductDetailContent />
            </Suspense>
        </div>
    );
}
