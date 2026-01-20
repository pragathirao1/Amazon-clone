'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: any }) {
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };

    return (
        <div className="product-card">
            <Link href={`/productDetail?productId=${product.id}`}>
                <div className="product-image-container">
                    <Image
                        src={product.image_url}
                        alt={product.name}
                        width={200}
                        height={200}
                        className="product-image"
                    />
                </div>
            </Link>
            <div className="product-info">
                <Link href={`/productDetail?productId=${product.id}`}>
                    <h2 className="product-title">{product.name}</h2>
                </Link>
                <div className="product-rating">
                    <span style={{ color: '#DE7921' }}>
                        {'★'.repeat(Math.round(product.rating))}
                        {'☆'.repeat(5 - Math.round(product.rating))}
                    </span>
                    <span style={{ color: '#007185', marginLeft: '5px' }}>{product.rating}</span>
                </div>
                <div className="product-price">
                    <sup>$</sup>
                    {Math.floor(product.price)}
                    <sup>{(product.price % 1).toFixed(2).substring(2)}</sup>
                </div>
                <div className="prime-label">✓prime</div>
                <div className="delivery-info">
                    FREE delivery <span className="delivery-date">Tomorrow, Jan 21</span>
                </div>
                <button className="add-to-cart-small" onClick={handleAddToCart}>Add to cart</button>
            </div>
        </div>
    );
}
